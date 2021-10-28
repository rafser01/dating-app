import React from 'react'
import { useState } from 'react'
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

  const handleGender = async () => {
    await updateUserProfile({
      pending_signup_step: 'SIGN_UP_PHOTOS_SCREEN',
      gender: selectedGender,
    })
      .then(async () => {
        setInCompletedSession('SIGN_UP_PHOTOS_SCREEN')
        navigation.navigate('SIGN_UP_PHOTOS_SCREEN')
      })
      .catch((err: { message: string }) => {
        messageHandler.danger(err.message, false)
      })
  }

  return (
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
  )
}

export default SignUpGenderScreen
