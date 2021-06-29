import React from 'react'
import { useState } from 'react'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpGenderProps } from './SignUpGender.props'

const SignUpGenderScreen = ({ navigation }: SignUpGenderProps) => {
  const [disabled, setDisabled] = useState(false)

  return (
    <SignUpTemplate
      title="What's your gender?"
      disabled={disabled}
      onNextPress={() =>
        navigation.navigate('SIGN_UP_PHOTOS_SCREEN')
      }></SignUpTemplate>
  )
}

export default SignUpGenderScreen
