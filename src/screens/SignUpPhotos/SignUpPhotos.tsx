import React from 'react'
import { useState } from 'react'
import { Text } from 'react-native'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpPhotosProps } from './SignUpPhotos.props'

const SignUpPhotosScreen = ({ navigation }: SignUpPhotosProps) => {
  const [disabled, setDisabled] = useState(false)

  return (
    <SignUpTemplate
      title="Use your best photos & show who you are!"
      disabled={disabled}
      onNextPress={() =>
        navigation.navigate('SIGN_UP_PROFILE_ANSWERS_SCREEN')
      }></SignUpTemplate>
  )
}

export default SignUpPhotosScreen
