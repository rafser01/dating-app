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
} from './SignUpMode.style'
import { theme } from '../../theme'

const SignUpModeScreen = () => {
  const { setIsLoggedIn } = useAuthContext()
  const [disabled, setDisabled] = useState(false)
  const [option, setOption] = useState<'DATE' | 'FRIENDS'>()
  const isDate = option === 'DATE'
  const isFriends = option === 'FRIENDS'

  const handleLogin = () => {
    setIsLoggedIn(true)
  }

  return (
    <SignUpTemplate
      title="Pick a mode"
      disabled={disabled}
      onNextPress={handleLogin}>
      <SignUpModeContainer>
        <SignUpModeSubtitle color="paragraph" size={16}>
          {"You'll be able to swaitch modes later"}
        </SignUpModeSubtitle>

        <SignUpModeOptionContainer>
          <SignUpModeOption checked={isDate} onPress={() => setOption('DATE')}>
            <SignUpModeOptionTitle size={20} checked={isDate}>
              Date
            </SignUpModeOptionTitle>
            <SignUpModeOptionText checked={isDate}>
              Spark something special
            </SignUpModeOptionText>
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
            <SignUpModeOptionTitle size={20} checked={isFriends}>
              Friends
            </SignUpModeOptionTitle>
            <SignUpModeOptionText checked={isFriends}>
              Make new friends at every stage of life
            </SignUpModeOptionText>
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
