import React from 'react'
import { useState } from 'react'
import SignUpTemplate from '../../templates/SignUpTemplate'
// import { SignUpModeProps } from './SignUpMode.props'

const SignUpModeScreen = () => {
  const [disabled, setDisabled] = useState(false)

  const handleLogin = () => {
    // Login
  }

  return (
    <SignUpTemplate
      title="Pick a mode"
      disabled={disabled}
      onNextPress={handleLogin}></SignUpTemplate>
  )
}

export default SignUpModeScreen
