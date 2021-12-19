import React from 'react'
import { useState, useEffect } from 'react'
import { View } from 'react-native'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { useAuthContext } from '../../contexts/auth'
import { useUserContext } from '../../contexts/user/user.context'
import SignUpTemplate from '../../templates/SignUpTemplate'
import messageHandler from '../../utils/message-handler'
import { SignUpGenderProps } from './SignUpGender.props'

import {
  UserGenderStepText,
  UserGenderStepButton,
  UserGenderStepContainerButtons,
  UserGenderStepButtonText,
} from './SignUpGender.styled'

const SignUpGenderScreen = ({ navigation }: SignUpGenderProps) => {
  const [disabled, setDisabled] = useState(false)
  const { setInCompletedSession } = useAuthContext()
  const [selectedGender, setSelectedGender] = useState<'MALE' | 'FEMALE'>()
  const { updateUserProfile, loadingUpdateUser } = useUserContext()
  const [progress, setProgress] = useState(2)

  useEffect(() => {
    if (selectedGender && progress < 3) {
      setProgress(progress + 1)
    }
  }, [selectedGender])

  const handleGender = async () => {
    await updateUserProfile({
      pending_signup_step: 'SIGN_UP_GO_TO_MASS_SCREEN',
      gender: selectedGender,
    })
      .then(async () => {
        setInCompletedSession('SIGN_UP_GO_TO_MASS_SCREEN')
        navigation.navigate('SIGN_UP_GO_TO_MASS_SCREEN')
      })
      .catch((err: { message: string }) => {
        messageHandler.danger(err.message, false)
      })
  }

  return (
    <>
      <SignUpTemplate
        title="What’s your gender?"
        disabled={disabled || !selectedGender}
        loading={loadingUpdateUser}
        onNextPress={handleGender}
        closeIcon={false}>
        <UserGenderStepContainerButtons>
          <UserGenderStepButton
            onPress={() => setSelectedGender('MALE')}
            touched={selectedGender === 'MALE'}>
            <UserGenderStepButtonText touched={selectedGender === 'MALE'}>
              Man
            </UserGenderStepButtonText>
          </UserGenderStepButton>

          <UserGenderStepButton
            onPress={() => setSelectedGender('FEMALE')}
            touched={selectedGender === 'FEMALE'}>
            <UserGenderStepButtonText touched={selectedGender === 'FEMALE'}>
              Woman
            </UserGenderStepButtonText>
          </UserGenderStepButton>
        </UserGenderStepContainerButtons>

        <UserGenderStepText color="paragraph" size={16}>
          {"This can't be changed later"}
        </UserGenderStepText>
      </SignUpTemplate>

      <View
        style={{
          width: SCREEN_WIDTH,
          height: 5,
          backgroundColor: '#ddd',
          position: 'absolute',
          top: SCREEN_HEIGHT * 0.1,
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

export default SignUpGenderScreen
