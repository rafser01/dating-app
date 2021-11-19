import React from 'react'
import { useState } from 'react'
import Input from '../../components/Input'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'
import { SPECIAL_CHARACTERS_AND_SPACES_REG_EXP } from '../../constants/reg-exps'
import { useAuthContext } from '../../contexts/auth/auth.context'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { logger } from '../../utils/logger'
import messageHandler from '../../utils/message-handler'
import { normalizePhone } from '../../utils/normalize-phone'
import { SignUpPhoneNumberProps } from './SignUpPhoneNumber.props'
import {
  SignUpPhoneNumberContainer,
  SignUpPhoneNumberCountryCode,
} from './SignUpPhoneNumber.styled'

const SignUpPhoneNumberScreen = ({
  navigation,
  route,
}: SignUpPhoneNumberProps) => {
  const [phone, setPhone] = useState('')
  const { createOTP, loadingOTP } = useAuthContext()

  const handlePhoneChange = (text: string) => {
    setPhone(normalizePhone(text))
  }

  const handleNextPress = () => {
    createOTP(phone.replace(SPECIAL_CHARACTERS_AND_SPACES_REG_EXP, ''))
      .then(res => {
        logger.info('OTP', res.otp)
        navigation.navigate('SIGN_UP_OTP_SCREEN', {
          phone,
          requestId: res.request_id,
          login: route.params ? route.params.login : false,
        })
      })
      .catch(err => {
        messageHandler.danger(err.message, false)
      })
  }

  return (
    <SignUpTemplate
      title="What’s your cell phone number?"
      subtext="We'll send you a text with a verification code to make sure you're real. Message and data rates may apply."
      disabled={phone.length < 12}
      loading={loadingOTP}
      onNextPress={handleNextPress}>
      <SignUpPhoneNumberContainer>
        <SignUpPhoneNumberCountryCode />
        <Input
          value={phone}
          onChangeText={handlePhoneChange}
          style={{
            width: '62%',
            fontSize: IS_BIG_SCREEN ? 34 : 25,
            paddingBottom: 0,
          }}
          keyboardType="numeric"
          autoFocus
        />
      </SignUpPhoneNumberContainer>
    </SignUpTemplate>
  )
}

export default SignUpPhoneNumberScreen
