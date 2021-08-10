import React from 'react'
import { useState } from 'react'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpNameProps } from './SignUpName.props'
import Input from '../../components/Input'
import { SignUpPhoneNameContainer } from './SignUpName.styled'
import { useUserContext } from '../../contexts/user/user.context'
import messageHandler from '../../utils/message-handler'

const SignUpNameScreen = ({ navigation }: SignUpNameProps) => {
  const [name, setName] = useState('')
  const { updateUserProfile, loadingUpdateUser } = useUserContext()

  const handleNextPress = () => {
    const fullName = name.split(' ').filter(item => item !== '')

    updateUserProfile({
      first_name: fullName[0],
      last_name:
        fullName.length > 1 ? fullName.slice(1, fullName.length).join(' ') : '',
    })
      .then(() => {
        navigation.navigate('SIGN_UP_BIRTHDAY_SCREEN')
      })
      .catch(err => {
        messageHandler.danger(err.message)
      })
  }

  return (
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
  )
}

export default SignUpNameScreen
