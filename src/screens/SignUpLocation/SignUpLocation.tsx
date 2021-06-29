import React from 'react'
import { useState } from 'react'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpLocationProps } from './SignUpLocation.props'

const SignUpLocationScreen = ({ navigation }: SignUpLocationProps) => {
  const [disabled, setDisabled] = useState(false)

  return (
    <SignUpTemplate
      title="Enable location"
      disabled={disabled}
      onNextPress={() =>
        navigation.navigate('SIGN_UP_GENDER_SCREEN')
      }></SignUpTemplate>
  )
}

export default SignUpLocationScreen
