import React from 'react'
import { useState, useEffect } from 'react'
import { View } from 'react-native'
import { useAuthContext } from '../../contexts/auth/auth.context'
import SignUpTemplate from '../../templates/SignUpTemplate'
// import { IconButton } from 'react-native-paper'
// // import { SignUpModeProps } from './SignUpMode.props'
// import {
//   SignUpModeContainer,
//   SignUpModeSubtitle,
//   SignUpModeOptionContainer,
//   SignUpModeOption,
//   SignUpModeOptionTitle,
//   SignUpModeOptionText,
//   SignUpModeOptionCheck,
//   SignUpModeOptionTexts,
// } from './SignUpMode.style'
// import { theme } from '../../theme'
// import { useState } from 'react'
// import { useAuthContext } from '../../contexts/auth/auth.context'
// import SignUpTemplate from '../../templates/SignUpTemplate'
import { useUserContext } from '../../contexts/user'
import { MatchOption } from '../../types/api/match-option'
import messageHandler from '../../utils/message-handler'
import SelectMode from '../../components/SelectMode'
import { NativeStackNavigationProp } from 'react-native-screens/native-stack'
import { AuthParamList } from '../../navigation/Auth.navigator'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'

export interface SignUpGoToMassProps {
  navigation: NativeStackNavigationProp<AuthParamList>
}

const SignUpModeScreen = ({ navigation }: SignUpGoToMassProps) => {
  const { updateUserProfile, loadingUpdateUser } = useUserContext()
  const { setIsLoggedIn, setInCompletedSession } = useAuthContext()
  const [option, setOption] = useState<MatchOption>()
  const [progress, setProgress] = useState(4)

  useEffect(() => {
    if (option && progress < 5) {
      setProgress(progress + 1)
    }
  }, [option])

  const handleLogin = () => {
    updateUserProfile({
      match_mode: option,
    })
      .then(async () => {
        // setIsLoggedIn(true)
        setInCompletedSession('SIGN_UP_PHOTOS_SCREEN')
        navigation.navigate('SIGN_UP_PHOTOS_SCREEN')
      })
      .catch(err => {
        messageHandler.danger(err.message)
      })
  }

  return (
    <>
      <SignUpTemplate
        title="Pick a mode"
        loading={loadingUpdateUser}
        disabled={option === undefined}
        onNextPress={handleLogin}>
        <SelectMode onChange={setOption} />
      </SignUpTemplate>

      <View
        style={{
          width: SCREEN_WIDTH,
          height: 5,
          backgroundColor: '#ddd',
          position: 'absolute',
          top: SCREEN_HEIGHT * 0.08,
        }}>
        <View
          style={{
            width: SCREEN_WIDTH * (progress / 8),
            height: 5,
            backgroundColor: '#842BD7',
          }}></View>
      </View>
    </>
  )
}

export default SignUpModeScreen
