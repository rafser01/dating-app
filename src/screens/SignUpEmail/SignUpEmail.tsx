import React from 'react'
import { useState, useEffect } from 'react'
import { Keyboard, Text } from 'react-native'
import { useMutation } from 'react-query'
import * as Amplitude from 'expo-analytics-amplitude'

import { updateUserProfile } from '../../fetchers/users'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpEmailProps } from './SignUpEmail.props'
import Input from '../../components/Input'
import {
  SignUpEmailContainer,
  SignUpSkipContainer,
  SignUpSkipText,
  SignUpTemplateSubText,
} from './SignUpEmail.styled'
import messageHandler from '../../utils/message-handler'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'
import { AMPLITUDE_FILL_EMAIL_ADDRESS } from '../../constants/amplitude'

const SignUpEmailScreen = ({ navigation }: SignUpEmailProps) => {
  const [email, setEmail] = useState('')
  const [inputPadding, setInputPadding] = useState(0)

  const {
    mutate: mutateUpdateUserProfile,
    isLoading: loadingUpdateUserProfile,
  } = useMutation(
    (body: TUserUpdateRequest) =>
      updateUserProfile({
        ...body,
        pending_signup_step: 'SIGN_UP_LOCATION_SCREEN',
      }),
    {
      onSuccess: (response: TUser) => {
        Amplitude.setUserPropertiesAsync({ email })
        Amplitude.logEventAsync(AMPLITUDE_FILL_EMAIL_ADDRESS)
        navigation.navigate(
          response.pending_signup_step || 'SIGN_UP_LOCATION_SCREEN',
          { from: 'auth' }
        )
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err: any) => {
        messageHandler.danger(JSON.stringify(err.response.data), false)
      },
    }
  )

  useEffect(() => {
    const showSubscription = Keyboard.addListener('keyboardWillShow', (evt) => {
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

  const handleNextPress = async () => {
    if (!email || email === '') {
      return
    }
    await mutateUpdateUserProfile({ email })
  }

  const handleSkipPress = async () => {
    await mutateUpdateUserProfile({})
  }

  return (
    <SignUpTemplate
      title="What's your email?"
      disabled={email.trim().length < 3}
      loading={loadingUpdateUserProfile}
      onNextPress={handleNextPress}>
      <SignUpTemplateSubText>
        {`We use this to recover your account if can't log in.`}
      </SignUpTemplateSubText>
      <SignUpEmailContainer>
        {(!email || email === '') && (
          <Text
            style={{
              position: 'absolute',
              marginTop: '9%',
              color: '#D8D8D8',
              fontSize: 28,
              alignContent: 'center',
              paddingLeft: 10,
              paddingBottom: 0,
            }}>
            email@example.com
          </Text>
        )}
        <Input
          mt={24}
          textContentType="emailAddress"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          style={{ flex: 1, fontSize: IS_BIG_SCREEN ? 38 : 34 }}
          autoFocus
        />
      </SignUpEmailContainer>
      <SignUpSkipContainer
        onPress={handleSkipPress}
        style={{
          bottom: inputPadding,
        }}>
        <SignUpSkipText
          style={{ color: email && email !== '' ? 'black' : 'gray' }}>
          Skip
        </SignUpSkipText>
      </SignUpSkipContainer>
    </SignUpTemplate>
  )
}

export default SignUpEmailScreen
