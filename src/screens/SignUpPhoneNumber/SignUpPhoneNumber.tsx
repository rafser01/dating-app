import React from 'react'
import { useState } from 'react'
import { TextInput } from 'react-native'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpPhoneNumberProps } from './SignUpPhoneNumber.props'

const SignUpPhoneNumberScreen = ({ navigation }: SignUpPhoneNumberProps) => {
  const [disabled, setDisabled] = useState(false)

  return (
    <SignUpTemplate
      title="What's your phone number?"
      disabled={disabled}
      onNextPress={() => navigation.navigate('SIGN_UP_OTP_SCREEN')}>
      <TextInput placeholder="Type here" />
    </SignUpTemplate>
  )
}

export default SignUpPhoneNumberScreen
