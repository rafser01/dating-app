import React from 'react'
import { useState } from 'react'
import { View } from 'react-native'
import { useAuthContext } from '../../contexts/auth/auth.context'
import SignUpTemplate from '../../templates/SignUpTemplate'
// import { SignUpModeProps } from './SignUpMode.props'

const SignUpModeScreen = () => {
  const { setIsLoggedIn } = useAuthContext()
  const [disabled, setDisabled] = useState(false)

  const handleLogin = () => {
    setIsLoggedIn(true)
  }

  return (
    <SignUpTemplate
      title="Pick a mode"
      disabled={disabled}
      onNextPress={handleLogin}>
      <View></View>
    </SignUpTemplate>
  )
}

export default SignUpModeScreen
