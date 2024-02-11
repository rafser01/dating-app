import React from 'react'
import { useState } from 'react'
import { TouchableOpacity, StyleSheet, View, Platform } from 'react-native'
import { useActionSheet } from '@expo/react-native-action-sheet'
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field'
import { useMutation, useQueryClient } from 'react-query'
import { AppEventsLogger } from 'react-native-fbsdk-next'
import { createOTP, registerUserOrLogin } from '../../fetchers/auth'
import {
  TCreateOTPResponse,
  TRegisterUserOrLoginRequest,
  TRegisterUserOrLoginResponse,
} from '../../fetchers/auth.types'
import { TUser } from '../../fetchers/users.types'
import { SPECIAL_CHARACTERS_AND_SPACES_REG_EXP } from '../../constants/reg-exps'
import Text from '../../components/Text'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { palette, theme, typography } from '../../theme'

import messageHandler from '../../utils/message-handler'

import { SignUpOTPProps } from './SignUpOTP.props'
import { calculateMilesAwayToDC } from '../../utils/miles-to-dc'
import { testAutomationIds } from '../../constants/testConfig'
import useNotificationBadge from '../../hooks/use-notification-badge'
import { translate } from '../../i18n'
import { storage } from '../../utils'
import {
  CONSUMED,
  REFERRAL_LINK,
  REFERRAL_LINK_CONSUMED,
  REFERRAL_LINK_PREMIUM_1,
} from '../../constants'
import { useDispatch } from 'react-redux'
import {
  AppDispatch,
  RootState,
  updateAwards,
  updateNumberOfSessionsOnCurrentWeek,
  updateReferAward,
} from '../../store'
import { ampli } from '../../ampli'
import { CommonActions } from '@react-navigation/native'
import { captureException } from '@sentry/react-native'
import { SignUpWelcomeVersion } from '../SignUpWelcomeScreen'
import { updateUserProfile } from '../../fetchers/users'
import { addAuthBreadCrumbs } from '../../utils/sentry'
import { Box } from '../../components/Box'
import { RestyleText } from '../../components/ReStyleText'
import { dynamicCSS } from '../../utils/styleUtils'
import ProgressBar from '../../components/ProgressBar'
import { PRIMARY } from '../../components/ProgressBar/ProgressBar.type'
import { useSelector } from 'react-redux'
import { updateInitialLoader } from '../../store/common'

const CELL_COUNT = 6

const SignUpOTPScreen = ({ route, navigation }: SignUpOTPProps) => {
  const queryClient = useQueryClient()
  const { initial_data_status } = useSelector(
    (state: RootState) => state.commonStore
  )
  const { showActionSheetWithOptions } = useActionSheet()
  const { updateBadge } = useNotificationBadge()
  const { phone, requestId } = route.params
  const [code, setCode] = useState('')
  const [requestIdCode, setRequestIdCode] = useState<string>(requestId)
  const ref = useBlurOnFulfill({ value: code, cellCount: CELL_COUNT })
  const [referrer, setReferrer] = useState<string | null>(null)
  const [typeOfReferralProgram, setTypeOfReferralProgram] = useState<
    'regular' | 'premium1' | null
  >(null)
  const dispatch = useDispatch<AppDispatch>()
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value: code,
    setValue: setCode,
  })

  const { mutate: mutateCreateOTP, isLoading: loadingCreateOTP } = useMutation(
    (phone: string) => createOTP(phone),
    {
      onSuccess: (response: TCreateOTPResponse) => {
        if (process.env.NODE_ENV !== 'production') {
          // eslint-disable-next-line no-console
          console.log('OTP', response.otp)
        }
        navigation.navigate('SIGN_UP_OTP_SCREEN', {
          phone,
          requestId: response.request_id,
          login: route.params ? route.params.login : false,
        })
      },
    }
  )

  const { mutate: mutateConfirmOTP, isLoading: loadingConfirmOTP } =
    useMutation(
      (body: TRegisterUserOrLoginRequest) => registerUserOrLogin(body),
      {
        onSuccess: async (response: TRegisterUserOrLoginResponse) => {
          if (referrer) {
            await storage.setString(REFERRAL_LINK_CONSUMED, CONSUMED)

            if (
              response?.referrer_msg == 'No referrer found' ||
              response?.referrer_msg == 'Not valid'
            ) {
              if (response?.referrer_msg == 'No referrer found') {
                ampli.referralFailedNoReferrerFound({
                  referral_link: referrer,
                  referee_mobile_number: response?.mobile_number,
                })
              } else if (response?.referrer_msg == 'Not valid') {
                ampli.referralFailedNotValid({
                  referee_mobile_number: response?.mobile_number,
                  referral_link: referrer,
                })
              }
              if (typeOfReferralProgram == 'regular') {
                dispatch(updateReferAward(response.referrer_msg))
                dispatch(updateAwards('regular'))
              }
            }
          }

          ampli.identify(phone, { otpVerification: true })
          AppEventsLogger.setUserID(phone)
          ampli.verifyPhoneNumber({ phone })
          addAuthBreadCrumbs(
            'SIGN_UP_OTP_SCREEN',
            'api_response_success',
            'Verify Phone Number'
          )
          if (response.profile_completed) {
            if (
              initial_data_status.includes(0) &&
              initial_data_status.includes(1)
            ) {
              dispatch(updateInitialLoader(null))
            }
            // TODO: Ali - What is the difference between having state profile_completed=true & pending_signup_step:SIGN_UP_WELCOME_SCREEN ?
            const userData: TUser = response
            const milesAway = calculateMilesAwayToDC(userData)
            const isWithin25MilesToDC = milesAway && milesAway <= 25
            const userProperties: { [key: string]: unknown } = {
              isWithin25MilesDC: isWithin25MilesToDC,
              is_profile_completed: response.profile_completed,
              dob: response.birth_date,
              email: response.email,
              gender: response.gender,
              mass_attendance: response.go_to_mass,
              location: response.location,
              mode: response.match_mode,
              name: response.first_name,
              notifications:
                response.email_enabled_new_likes ||
                response.email_enabled_new_matches ||
                response.email_enabled_new_messages ||
                response.push_enabled_new_likes ||
                response.push_enabled_new_matches ||
                response.push_enabled_new_messages,
            }
            if (response.subscription) {
              userProperties['is_subscriber'] = true
              userProperties['subscription_product_id'] =
                response.subscription?.product_id
              userProperties['subscription_price'] =
                response?.subscription?.price
              userProperties['subscription_duration'] =
                response?.subscription?.duration
            }

            ampli.identify(phone, { ...userProperties, otpVerification: true })
            AppEventsLogger.setUserData({
              email: response?.email as string,
              firstName: response?.first_name as string,
              gender: response?.gender?.toLowerCase() == 'male' ? 'm' : 'f',
              phone: phone,
              state: response?.metro?.state,
              city: response?.metro?.name,
            })
            queryClient.invalidateQueries({ queryKey: ['Me'] })
            // User will be navigated to Primary Navigator as condition in Root will be met
            await updateBadge(queryClient)
            dispatch(updateNumberOfSessionsOnCurrentWeek())
            const resetAction = CommonActions.reset({
              index: 0,
              routes: [{ name: 'PRIMARY_NAVIGATOR' }],
            })
            navigation.dispatch(resetAction)
          } else {
            ampli.accountCreated({ phone })
            ampli.identify(phone, {
              otpVerification: true,
              is_profile_completed: false,
            })

            // Log FB events
            AppEventsLogger.logEvent(
              AppEventsLogger.AppEvents.CompletedRegistration,
              {
                [AppEventsLogger.AppEventParams.RegistrationMethod]: 'OTP',
              }
            )
            AppEventsLogger.logEvent('Start Signup')
            if (!response.pending_signup_step) {
              updateUserProfile({
                pending_signup_step: 'SIGN_UP_NEW_WELCOME_SCREEN',
              })
            }
            navigation.navigate(
              response.pending_signup_step || 'SIGN_UP_NEW_WELCOME_SCREEN',
              {
                version: SignUpWelcomeVersion.WELCOME,
              }
            )
          }
        },
        onError: async (error) => {
          captureException(error)
          if (referrer) {
            // await storage.setString(REFERRAL_LINK_CONSUMED, CONSUMED)
            // await storage.remove(REFERRAL_LINK)
          }
          messageHandler.danger('Invalid OTP', false)
        },
      }
    )

  const handleGetCode = async () => {
    await mutateCreateOTP(
      phone.replace(SPECIAL_CHARACTERS_AND_SPACES_REG_EXP, '')
    )
  }

  const handleConfirmOTP = async () => {
    if (!code) {
      return
    }
    const regular_referral = await storage.getString(REFERRAL_LINK)
    // const referral_consumed = await storage.getString(REFERRAL_LINK_CONSUMED)
    const ONE_MONTH_FREE_TRIAL_REFERRAL = await storage.getString(
      REFERRAL_LINK_PREMIUM_1
    )
    const referrerUserName =
      regular_referral || ONE_MONTH_FREE_TRIAL_REFERRAL || null
    if (regular_referral) {
      setTypeOfReferralProgram('regular')
    }
    if (ONE_MONTH_FREE_TRIAL_REFERRAL) {
      setTypeOfReferralProgram('premium1')
    }
    if (referrerUserName) {
      setReferrer(referrerUserName)
      const requestData = {
        requestId: requestIdCode,
        otp: code,
        referrer: referrerUserName,
      }
      mutateConfirmOTP(requestData)
    } else {
      mutateConfirmOTP({
        requestId: requestIdCode,
        otp: code,
      })
    }
  }

  const handleNavigateEditNumber = () => {
    setRequestIdCode('')
    setCode('')
    navigation.navigate('SIGN_UP_PHONE_NUMBER_SCREEN')
  }

  const handleShowActionSheetWithOptions = () => {
    const options = ['Send Again', 'Edit Number', 'Cancel']
    const destructiveButtonIndex = 0
    const cancelButtonIndex = 2

    showActionSheetWithOptions(
      {
        options,
        cancelButtonIndex,
        destructiveButtonIndex,
      },
      (buttonIndex) => {
        switch (buttonIndex) {
          case 0:
            handleGetCode()
            addAuthBreadCrumbs('SIGN_UP_OTP_SCREEN', 'click', 'SEND OTP AGAIN')
            break
          case 1:
            handleNavigateEditNumber()
            addAuthBreadCrumbs('SIGN_UP_OTP_SCREEN', 'click', 'EDIT PHONE')
            break
          default:
            break
        }
      }
    )
  }

  return (
    <>
      <SignUpTemplate
        title={translate('signupOtp.enterVerificationCode')}
        disabled={code.length < 6}
        loading={loadingConfirmOTP || loadingCreateOTP}
        onNextPress={handleConfirmOTP}>
        <Box flexDirection="row" marginTop={'xl'}>
          <Text size={15} font={'poppins'} color={palette.grey8}>
            Sent to {phone.replace(/\(|\)/g, '').replace('-', ' ')}
          </Text>
          <Box
            marginHorizontal={'tiny'}
            justifyContent="center"
            alignSelf="center"
            width={4}
            height={4}
            borderRadius={2}
            backgroundColor="grey8">
            {/* <Text color={palette.grey8} size={24}>{} .</Text> */}
          </Box>
          <RestyleText
            fontFamily={'Poppins-SemiBold'}
            fontSize={14}
            color="primary"
            onPress={() => navigation.goBack()}>
            {' '}
            {translate('signupOtp.edit')}
          </RestyleText>
        </Box>
        <Box>
          <CodeField
            ref={ref}
            {...props}
            value={code}
            autoFocus={true}
            onChangeText={(code) => {
              setCode(code)
              addAuthBreadCrumbs('SIGN_UP_OTP_SCREEN', 'input', 'FILL OTP')
            }}
            cellCount={CELL_COUNT}
            rootStyle={styles.inputRoot}
            keyboardType="number-pad"
            textContentType="oneTimeCode"
            onEndEditing={handleConfirmOTP}
            testID={`${testAutomationIds.testInput}`}
            renderCell={({ index, symbol, isFocused }) => (
              <View
                key={index}
                style={[
                  styles.inputCell,
                  isFocused && styles.inputCellHighLighted,
                ]}>
                <Text
                  style={styles.inputCode}
                  size={Platform.OS == 'ios' ? 26 : 24}
                  weight="400"
                  align="center"
                  onLayout={getCellOnLayoutHandler(index)}>
                  {symbol || (isFocused ? <Cursor /> : null)}
                </Text>
              </View>
            )}
          />
          <TouchableOpacity
            style={dynamicCSS('marginTop', 10)}
            onPress={handleShowActionSheetWithOptions}>
            <RestyleText
              fontFamily={'Poppins-SemiBold'}
              fontSize={14}
              color="primary">
              {translate('signupOtp.didntGetCode')}
            </RestyleText>
          </TouchableOpacity>
        </Box>
      </SignUpTemplate>
      <ProgressBar type="INITIAL" step={PRIMARY.OTP} hasCloseIcon={true} />
    </>
  )
}

const styles = StyleSheet.create({
  inputRoot: {
    marginVertical: 30,
  },
  inputCell: {
    fontSize: 40,
    width: 45,
    height: 45,
    borderBottomColor: theme.colors.black,
    borderBottomWidth: 1,
    paddingBottom: 10,
  },
  inputCellHighLighted: {
    borderBottomColor: palette.primary,
  },
  inputCode: { fontFamily: typography['poppins-semibold'], height: 40 },
})

export default SignUpOTPScreen
