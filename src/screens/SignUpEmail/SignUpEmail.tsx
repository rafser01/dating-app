import React from 'react'
import { useState, useEffect } from 'react'
import { Keyboard } from 'react-native'

import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpEmailProps } from './SignUpEmail.props'
import Input from '../../components/Input'
import {
  SignUpEmailContainer,
  SignUpSkipContainer,
  SignUpSkipText,
  SignUpTemplateSubText,
} from './SignUpEmail.styled'
import { useUserContext } from '../../contexts/user/user.context'
import messageHandler from '../../utils/message-handler'

const SignUpEmailScreen = ({ navigation }: SignUpEmailProps) => {
  const [email, setEmail] = useState('')
  const [isValid, setIsValid] = useState<boolean>(false)
  const { updateUserProfile, loadingUpdateUser } = useUserContext()
  const [inputPadding, setInputPadding] = useState(0)

  useEffect(() => {
    if (email && email !== '') {
      setIsValid(true)
    }
  }, [email])

  useEffect(() => {
    const showSubscription = Keyboard.addListener('keyboardWillShow', evt => {
      setInputPadding(evt.endCoordinates.height)
    })
    const hideSubscription = Keyboard.addListener('keyboardWillHide', () => {
      setInputPadding(0)
    })

    return () => {
      Keyboard.removeSubscription(showSubscription)
      Keyboard.removeSubscription(hideSubscription)
    }
  }, [])

  const handleNextPress = () => {
    if (!email || email === '') {
      return
    }

    updateUserProfile({
      email: email,
    })
      .then(() => {
        navigation.navigate('SIGN_UP_LOCATION_SCREEN', { from: 'auth' })
      })
      .catch(err => {
        messageHandler.danger(err.message)
      })
  }

  const handleSkipPress = () => {
    navigation.navigate('SIGN_UP_LOCATION_SCREEN', { from: 'auth' })
  }

  return (
    <SignUpTemplate
      title="What's your email?"
      disabled={email.trim().length < 3}
      loading={loadingUpdateUser}
      onNextPress={handleNextPress}>
      <SignUpTemplateSubText>
        {`We use this to recover your account if can't log in.`}
      </SignUpTemplateSubText>
      <SignUpEmailContainer>
        <Input
          mt={24}
          textContentType="emailAddress"
          value={email}
          onChangeText={setEmail}
          style={{ flex: 1 }}
          autoFocus
        />
      </SignUpEmailContainer>
      <SignUpSkipContainer
        onPress={handleSkipPress}
        style={{
          bottom: inputPadding,
        }}>
        <SignUpSkipText style={{ color: !isValid ? 'gray' : 'black' }}>
          Skip
        </SignUpSkipText>
      </SignUpSkipContainer>
    </SignUpTemplate>
  )
}

export default SignUpEmailScreen
