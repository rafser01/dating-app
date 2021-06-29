import React from 'react'
import { useState } from 'react'
import { TextInput } from 'react-native'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpOTPProps } from './SignUpOTP.props'

const SignUpOTPScreen = ({ navigation }: SignUpOTPProps) => {
  const [disabled, setDisabled] = useState(false)

  return (
    <SignUpTemplate
      title="Enter your verification code"
      disabled={disabled}
      onNextPress={() => navigation.navigate('SIGN_UP_NAME_SCREEN')}>
      <TextInput placeholder="Type here" />
    </SignUpTemplate>
  )
}

export default SignUpOTPScreen
