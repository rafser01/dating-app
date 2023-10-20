import React, { useEffect, useRef } from 'react'
import { useState } from 'react'

import { useMutation } from 'react-query'
import { Alert } from 'react-native'

import { createOTP } from '../../fetchers/auth'
import { TCreateOTPResponse } from '../../fetchers/auth.types'
import Input from '../../components/Input'
import { SPECIAL_CHARACTERS_AND_SPACES_REG_EXP } from '../../constants/reg-exps'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { normalizePhone } from '../../utils/normalize-phone'
import { SignUpPhoneNumberProps } from './SignUpPhoneNumber.props'
import {
  SignUpPhoneNumberCountryCode,
  styles,
} from './SignUpPhoneNumber.styled'
import PhoneIcon from '../../assets/icons/PhoneIcon.png'
import ErrorModal from '../../components/ErroModal'
import { testAutomationIds } from '../../constants/testConfig'
import { translate } from '../../i18n'
import { ampli } from '../../ampli'
import { addAuthBreadCrumbs } from '../../utils/sentry'
import { dynamicCSS } from '../../utils/styleUtils'
import { Box } from '../../components/Box'
import { RestyleText } from '../../components/ReStyleText'
import { typography } from '../../theme'

const SignUpPhoneNumberScreen = ({
  navigation,
  route,
}: SignUpPhoneNumberProps) => {
  const [phone, setPhone] = useState('')
  const [showError, setShowError] = useState(false)
  const input = useRef()
  const { mutate: mutateCreateOTP, isLoading: loadingCreateOTP } = useMutation(
    (phone: string) => createOTP(phone),
    {
      onSuccess: (response: TCreateOTPResponse) => {
        // eslint-disable-next-line no-console
        console.log('OTP', response.otp)
        ampli.identify(phone, { otpVerification: false })
        ampli.fillPhoneNumber({ phone })
        navigation.navigate('SIGN_UP_OTP_SCREEN', {
          phone,
          requestId: response.request_id,
          login: route.params ? route.params.login : false,
        })
      },
      onError: (e) => {
        addAuthBreadCrumbs(
          'SIGN_UP_PHONE_NUMBER_SCREEN',
          'error',
          'api_response',
          { error: e }
        )
        if (phone && phone.length > 8) {
          ampli.errorInOtpSent({
            phone: phone,
            error: JSON.stringify(e),
          })
        }
        setShowError(true)
      },
    }
  )

  const reportError = () => {
    Alert.alert(
      translate('signupPhoneNumber.errorReported'),
      translate('signupPhoneNumber.thanksForReportingError'),
      [
        {
          text: 'Ok',
          onPress: () => navigation.goBack(),
          style: 'cancel',
        },
      ]
    )
  }

  const closeModal = () => {
    setShowError(false)
  }

  const handlePhoneChange = (text: string) => {
    addAuthBreadCrumbs(
      'SIGN_UP_PHONE_NUMBER_SCREEN',
      'input',
      'Fill Phone Number',
      { input: text }
    )
    setPhone(normalizePhone(text))
  }

  const handleNextPress = async () => {
    addAuthBreadCrumbs('SIGN_UP_PHONE_NUMBER_SCREEN', 'click', 'NEXT')
    await mutateCreateOTP(
      phone.replace(SPECIAL_CHARACTERS_AND_SPACES_REG_EXP, '')
    )
  }
  useEffect(() => {
    setTimeout(() => {
      input?.current?.focus()
    }, 600)
  }, [])

  return (
    <>
      <SignUpTemplate
        icon={PhoneIcon}
        title={translate('signupPhoneNumber.whatIsYourCell')}
        // subtext={translate('signupPhoneNumber.willSendYouTextVerification')}
        disabled={phone.length < 12}
        loading={loadingCreateOTP}
        onNextPress={handleNextPress}
        titleStyle={dynamicCSS('marginHorizontal', 0)}>
        <Box marginTop={'xxxl'} flexDirection="row" marginHorizontal={'ten'}>
          <SignUpPhoneNumberCountryCode style={styles.countryCode} />
          <Input
            ref={input}
            value={phone}
            testID={testAutomationIds.testPhone}
            onChangeText={handlePhoneChange}
            style={styles.inputStyle}
            keyboardType="numeric"
            maxLength={12}
            size
          />
        </Box>
        <Box>
          <RestyleText
            fontSize={13}
            color="grey8"
            fontFamily={typography['poppins']}
            marginTop={'large'}
            marginHorizontal={'ten'}>
            {translate('signupPhoneNumber.willSendYouTextVerification')}
          </RestyleText>
        </Box>
      </SignUpTemplate>
      {showError && (
        <ErrorModal
          visible={showError}
          onClose={closeModal}
          onOk={reportError}
          tutorial={translate('signupPhoneNumber.hmm')}
          islikedPage={false}
        />
      )}
    </>
  )
}

export default SignUpPhoneNumberScreen
