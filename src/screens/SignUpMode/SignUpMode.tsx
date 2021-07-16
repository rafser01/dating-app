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

const SignUpModeScreen = () => {
  const { updateUserProfile, loadingUpdateUser } = useUserContext()
  const { setIsLoggedIn } = useAuthContext()
  const [option, setOption] = useState<MatchOption>()
  const isFriends = option === 'FRIENDS'
  const isDate = option === 'DATE'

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
      <SignUpModeContainer>
        <SignUpModeSubtitle color="paragraph" size={16}>
          {"You'll be able to switch modes later"}
        </SignUpModeSubtitle>

        <SignUpModeOptionContainer>
          <SignUpModeOption checked={isDate} onPress={() => setOption('DATE')}>
            <SignUpModeOptionTexts>
              <SignUpModeOptionTitle checked={isDate}>
                Date
              </SignUpModeOptionTitle>
              <SignUpModeOptionText checked={isDate}>
                Spark something special
              </SignUpModeOptionText>
            </SignUpModeOptionTexts>
            <SignUpModeOptionCheck checked={isDate}>
              <IconButton
                icon="check"
                color={isDate ? theme.colors.primary : 'transparent'}
                size={20}
              />
            </SignUpModeOptionCheck>
          </SignUpModeOption>
          <SignUpModeOption
            checked={isFriends}
            onPress={() => setOption('FRIENDS')}>
            <SignUpModeOptionTexts>
              <SignUpModeOptionTitle size={20} checked={isFriends}>
                Friends
              </SignUpModeOptionTitle>
              <SignUpModeOptionText checked={isFriends}>
                Make new friends at every stage of life
              </SignUpModeOptionText>
            </SignUpModeOptionTexts>
            <SignUpModeOptionCheck checked={isFriends}>
              <IconButton
                icon="check"
                color={isFriends ? theme.colors.primary : 'transparent'}
                size={20}
              />
            </SignUpModeOptionCheck>
          </SignUpModeOption>
        </SignUpModeOptionContainer>
      </SignUpModeContainer>
    </SignUpTemplate>
  )
}

export default SignUpModeScreen
