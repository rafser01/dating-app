import React from 'react'
import { useState } from 'react'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpProfileAnswersProps } from './SignUpProfileAnswers.props'

const SignUpProfileAnswersScreen = ({
  navigation,
}: SignUpProfileAnswersProps) => {
  const [disabled, setDisabled] = useState(false)

  return (
    <SignUpTemplate
      title="Write your profile answers"
      disabled={disabled}
      onNextPress={() =>
        navigation.navigate('SIGN_UP_MODE_SCREEN')
      }></SignUpTemplate>
  )
}

export default SignUpProfileAnswersScreen
