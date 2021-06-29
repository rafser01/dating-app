import React from 'react'
import { useState } from 'react'
import { Text, TextInput } from 'react-native'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpBirthdayProps } from './SignUpBirthday.props'

const SignUpBirthdayScreen = ({ navigation }: SignUpBirthdayProps) => {
  const [disabled, setDisabled] = useState(false)

  return (
    <SignUpTemplate
      title="What's your date of birth?"
      disabled={disabled}
      onNextPress={() => navigation.navigate('SIGN_UP_LOCATION_SCREEN')}>
      <TextInput placeholder="Type here" />
    </SignUpTemplate>
  )
}

export default SignUpBirthdayScreen
