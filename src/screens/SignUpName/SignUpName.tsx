import React from 'react'
import { useState } from 'react'
import { TextInput } from 'react-native'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpNameProps } from './SignUpName.props'

const SignUpNameScreen = ({ navigation }: SignUpNameProps) => {
  const [disabled, setDisabled] = useState(false)

  return (
    <SignUpTemplate
      title="What's your name?"
      disabled={disabled}
      onNextPress={() => navigation.navigate('SIGN_UP_BIRTHDAY_SCREEN')}>
      <TextInput placeholder="Type here" />
    </SignUpTemplate>
  )
}

export default SignUpNameScreen
