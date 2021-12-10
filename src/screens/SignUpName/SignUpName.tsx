import React from 'react'
import { useState, useEffect } from 'react'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpNameProps } from './SignUpName.props'
import Input from '../../components/Input'
import { SignUpPhoneNameContainer } from './SignUpName.styled'
import { useUserContext } from '../../contexts/user/user.context'
import messageHandler from '../../utils/message-handler'
import { View } from 'react-native'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { useAuthContext } from '../../contexts/auth'

const SignUpNameScreen = ({ navigation }: SignUpNameProps) => {
  const [name, setName] = useState('')
  const { updateUserProfile, loadingUpdateUser } = useUserContext()
  const [progress, setProgress] = useState(0.5)
  const { setInCompletedSession } = useAuthContext()

  useEffect(() => {
    if (name && progress < 1) {
      setProgress(progress + 1)
    }
  }, [name])

  const handleNextPress = () => {
    const fullName = name.split(' ').filter(item => item !== '')

    updateUserProfile({
      pending_signup_step: 'SIGN_UP_BIRTHDAY_SCREEN',
      first_name: fullName[0],
      last_name:
        fullName.length > 1 ? fullName.slice(1, fullName.length).join(' ') : '',
    })
      .then(async () => {
        setInCompletedSession('SIGN_UP_BIRTHDAY_SCREEN')
        navigation.navigate('SIGN_UP_BIRTHDAY_SCREEN')
      })
      .catch(err => {
        messageHandler.danger(err.message)
      })
  }

  return (
    <>
      <SignUpTemplate
        title="What's your name?"
        disabled={name.trim().length < 3}
        loading={loadingUpdateUser}
        onNextPress={handleNextPress}>
        <SignUpPhoneNameContainer>
          <Input
            mt={24}
            value={name}
            onChangeText={setName}
            style={{ flex: 1 }}
            autoFocus
          />
        </SignUpPhoneNameContainer>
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

export default SignUpNameScreen
