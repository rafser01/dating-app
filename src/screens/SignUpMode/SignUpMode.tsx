import React from 'react'
import { useState } from 'react'
import { View } from 'react-native'
import { useAuthContext } from '../../contexts/auth/auth.context'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { IconButton } from 'react-native-paper'
// import { SignUpModeProps } from './SignUpMode.props'
import {
  SignUpModeContainer,
  SignUpModeSubtitle,
  SignUpModeOptionContainer,
  SignUpModeOption,
  SignUpModeOptionTitle,
  SignUpModeOptionText,
  SignUpModeOptionCheck,
  SignUpModeOptionTexts,
} from './SignUpMode.style'
import { theme } from '../../theme'
import { useUserContext } from '../../contexts/user'
import { MatchOption } from '../../types/api/match-option'
import messageHandler from '../../utils/message-handler'
import SelectMode from '../../components/SelectMode'

const SignUpModeScreen = () => {
  const { updateUserProfile, loadingUpdateUser } = useUserContext()
  const { setIsLoggedIn } = useAuthContext()
  const [option, setOption] = useState<MatchOption>()

  const handleLogin = () => {
    updateUserProfile({
      match_mode: option,
    })
      .then(() => {
        setIsLoggedIn(true)
      })
      .catch(err => {
        messageHandler.danger(err.message)
      })
  }

  return (
    <SignUpTemplate
      title="Pick a mode"
      loading={loadingUpdateUser}
      disabled={option === undefined}
      onNextPress={handleLogin}>
      <SelectMode onChange={setOption} />
    </SignUpTemplate>
  )
}

export default SignUpModeScreen
