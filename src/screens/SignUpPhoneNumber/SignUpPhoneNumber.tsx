import React from 'react'
import { useState } from 'react'
import Input from '../../components/Input'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { normalizePhone } from '../../utils/normalize-phone'
import { SignUpPhoneNumberProps } from './SignUpPhoneNumber.props'
import {
  SignUpPhoneNumberContainer,
  SignUpPhoneNumberCountryCode,
} from './SignUpPhoneNumber.styled'

const SignUpPhoneNumberScreen = ({ navigation }: SignUpPhoneNumberProps) => {
  const [phone, setPhone] = useState('')

  const handlePhoneChange = (text: string) => {
    setPhone(normalizePhone(text))
  }

  return (
    <SignUpTemplate
      title="What's your phone number?"
      disabled={phone.length < 14}
      onNextPress={() => navigation.navigate('SIGN_UP_OTP_SCREEN', { phone })}>
      <SignUpPhoneNumberContainer>
        <SignUpPhoneNumberCountryCode />
        <Input
          value={phone}
          onChangeText={handlePhoneChange}
          style={{ flex: 1 }}
        />
      </SignUpPhoneNumberContainer>
    </SignUpTemplate>
  )
}

export default SignUpPhoneNumberScreen
