import React from 'react'
import { useState } from 'react'
import { TextInput } from 'react-native'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpOTPProps } from './SignUpOTP.props'

const SignUpOTPScreen = ({ route, navigation }: SignUpOTPProps) => {
  const [disabled, setDisabled] = useState(false)
  const { phone } = route.params

  return (
    <SignUpTemplate
      title="Enter your verification code"
      disabled={disabled}
      onNextPress={() => navigation.navigate('SIGN_UP_NAME_SCREEN')}>
      <TextInput placeholder="Type here" value={phone} />
    </SignUpTemplate>
  )
}

export default SignUpOTPScreen
