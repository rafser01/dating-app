import React from 'react'
import { useState, useEffect } from 'react'
import {
  Alert,
  StyleSheet,
  Platform,
  KeyboardEvent,
  TouchableOpacity,
  Image,
} from 'react-native'
import { useMutation } from 'react-query'
import { setAdjustResize, setAdjustPan } from 'rn-android-keyboard-adjust'

import RoundTick from '../../assets/icons/rounded_tick.png'
import { updateUserProfile } from '../../fetchers/users'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpEmailProps } from './SignUpEmail.props'
import Input from '../../components/Input'
import { SignUpEmailContainer } from './SignUpEmail.styled'

import { testAutomationIds } from '../../constants/testConfig'
import { palette, typography } from '../../theme'
import { translate } from '../../i18n'
import { ampli } from '../../ampli'
import { useDispatch } from 'react-redux'
import { AppDispatch, setUser } from '../../store'
import ProgressBar from '../../components/ProgressBar'
// import { onboardingProgress } from '../../service/helper'
import { Box } from '../../components/Box'

import { RestyleText } from '../../components/ReStyleText'
import { useKeyboardEvent } from '../../hooks/use-keyboard-event/useKeyboardEvent'
import { addAuthBreadCrumbs } from '../../utils/sentry'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { BASIC_INFO_STEPS } from '../../components/ProgressBar/ProgressBar.type'
import { IS_IOS } from '../../constants/breakpoint'
import { SCREEN_WIDTH } from '../../constants'

const SignUpEmailScreen = ({ navigation }: SignUpEmailProps) => {
  const [email, setEmail] = useState('')
  // const [progress, setProgress] = useState(
  //   onboardingProgress('SIGN_UP_EMAIL_SCREEN', false)
  // )
  const dispatch = useDispatch<AppDispatch>()
  const [isRadioSelected, setRadioSelect] = useState<boolean>(true)
  const mailformat =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/

  const {
    mutate: mutateUpdateUserProfile,
    isLoading: loadingUpdateUserProfile,
  } = useMutation(
    (body: TUserUpdateRequest) =>
      updateUserProfile({
        ...body,
        pending_signup_step: 'SIGN_UP_BIRTHDAY_SCREEN',
      }),
    {
      onSuccess: (response: TUser) => {
        dispatch(setUser(response))
        ampli.identify(undefined, { email })
        ampli.fillEmailAddress()
        navigation.navigate(
          response.pending_signup_step || 'SIGN_UP_BIRTHDAY_SCREEN',
          { from: 'auth' }
        )
      },
      onError: (e) => {
        addAuthBreadCrumbs('SIGN_UP_EMAIL_SCREEN', 'error', 'api response', {
          error: e,
        })
        return Alert.alert(translate('signupEmail.emailAlreadyInUse'))
      },
    }
  )
  useKeyboardEvent({
    onKeyBoardWillShow: (e: KeyboardEvent) => {
      if (Platform.OS == 'ios') {
        marketingEmailControlViewGroupBottom.value = withTiming(
          e?.endCoordinates?.height + 20,
          { duration: 500 }
        )
      }
    },
    onKeyboardWillHide: () => {
      if (Platform.OS == 'ios') {
        marketingEmailControlViewGroupBottom.value = withTiming(40, {
          duration: 500,
        })
      }
    },
  })

  // useEffect(() => {
  //   setProgress(onboardingProgress('SIGN_UP_EMAIL_SCREEN', !!email))
  // }, [email])

  const handleNextPress = async () => {
    if (!email || email === '' || !email.match(mailformat)) {
      return Alert.alert(translate('signupEmail.pleaseEnterValidEmail'))
    }
    await mutateUpdateUserProfile({
      email,
      email_enabled_marketing: isRadioSelected,
    })
  }

  useEffect(() => {
    if (Platform.OS == 'android') {
      setAdjustResize()
    }
    return () => {
      if (Platform.OS == 'android') {
        setAdjustPan()
      }
    }
  }, [])
  const AnimatedTouchableComponent =
    Animated.createAnimatedComponent(TouchableOpacity)
  const marketingEmailControlViewGroupBottom = useSharedValue(IS_IOS ? 40 : 10)
  const marketingEmailControlStyle = useAnimatedStyle(() => ({
    position: 'absolute',
    bottom: marketingEmailControlViewGroupBottom.value,
    marginHorizontal: 25,
    flexDirection: 'row',
    alignItems: 'center',
    maxWidth: '85%',
    zIndex: 0,
  }))

  return (
    <>
      <SignUpTemplate
        title={translate('signupEmail.whatisYourEmail')}
        disabled={email.trim().length < 3}
        loading={loadingUpdateUserProfile}
        onNextPress={handleNextPress}
        closeIcon={false}>
        <SignUpEmailContainer>
          <Input
            mt={45}
            textContentType="emailAddress"
            value={email}
            testID={testAutomationIds.testInputEmail}
            onChangeText={(text) => {
              setEmail(text)
              addAuthBreadCrumbs(
                'SIGN_UP_EMAIL_SCREEN',
                'input',
                'Fill Email Address',
                { input: text }
              )
            }}
            autoCapitalize="none"
            placeholder=" email@example.com"
            style={
              email?.length
                ? styles.inputStyleForFilled
                : styles.inputStyleForEmpty
            }
            autoFocus
            placeholderTextColor={palette.white5}
          />
        </SignUpEmailContainer>
      </SignUpTemplate>

      <ProgressBar step={BASIC_INFO_STEPS.EMAIL} type="BASIC_INFO" />
      <AnimatedTouchableComponent
        onPress={() => setRadioSelect(!isRadioSelected)}
        style={marketingEmailControlStyle}>
        {!isRadioSelected ? (
          <Box>
            <Image style={styles.selectedRadio} source={RoundTick} />
          </Box>
        ) : (
          <Box style={styles.unSelectedRadio}></Box>
        )}
        <Box paddingHorizontal={'medium'}>
          <RestyleText
            fontSize={Math.round(SCREEN_WIDTH / 30)}
            fontFamily={typography.poppins}
            color="grey8">
            {translate('signupEmail.marketingEmailControl')}
          </RestyleText>
        </Box>
      </AnimatedTouchableComponent>
    </>
  )
}

export default SignUpEmailScreen

const styles = StyleSheet.create({
  inputStyleForEmpty: {
    flex: 1,

    marginTop: 50,
    fontSize: 24,
    fontStyle: 'italic',
    fontFamily: 'Poppins-Medium',
  },
  inputStyleForFilled: {
    flex: 1,

    marginTop: 50,
    fontSize: Platform.OS == 'ios' ? 30 : 22,
    fontStyle: 'normal',
    fontFamily: typography['poppins-semibold'],
  },
  selectedRadio: { width: 21, height: 21 },
  unSelectedRadio: {
    borderColor: palette.primary,
    width: 21,
    height: 21,
    borderWidth: 1,
    borderRadius: 10.5,
  },
})
