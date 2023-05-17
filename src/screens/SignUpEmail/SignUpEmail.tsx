import React from 'react'
import { useState, useEffect } from 'react'
import { Keyboard, Alert, StyleSheet } from 'react-native'
import { useMutation } from 'react-query'

import {} from '@amplitude/analytics-react-native'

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
  SignUpEmailText,
} from './SignUpEmail.styled'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'

import { testAutomationIds } from '../../constants/testConfig'
import { theme } from '../../theme'
import { translate } from '../../i18n'
import { ampli } from '../../ampli'
import { useDispatch } from 'react-redux'
import { AppDispatch, setUser } from '../../store'
import ProgressBar from '../../components/ProgressBar'
import { onboardingProgress } from '../../service/helper'

const SignUpEmailScreen = ({ navigation }: SignUpEmailProps) => {
  const [email, setEmail] = useState('')
  const [progress, setProgress] = useState(
    onboardingProgress('SIGN_UP_EMAIL_SCREEN', false)
  )
  const dispatch = useDispatch<AppDispatch>()
  const [inputPadding, setInputPadding] = useState(0)
  const mailformat =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/

  const {
    mutate: mutateUpdateUserProfile,
    isLoading: loadingUpdateUserProfile,
  } = useMutation(
    (body: TUserUpdateRequest) =>
      updateUserProfile({
        ...body,
        pending_signup_step: 'SIGN_UP_BIRTHDAY_SCREEN',
      }),
    {
      onSuccess: (response: TUser) => {
        dispatch(setUser(response))
        ampli.identify(undefined, { email })
        ampli.fillEmailAddress()
        navigation.navigate(
          response.pending_signup_step || 'SIGN_UP_BIRTHDAY_SCREEN',
          { from: 'auth' }
        )
      },
      onError: () => {
        return Alert.alert(translate('signupEmail.emailAlreadyInUse'))
      },
    }
  )

  useEffect(() => {
    Keyboard.addListener('keyboardWillShow', (evt) => {
      setInputPadding(evt.endCoordinates.height)
    })
    Keyboard.addListener('keyboardWillHide', () => {
      setInputPadding(0)
    })
  }, [])

  useEffect(() => {
    setProgress(onboardingProgress('SIGN_UP_EMAIL_SCREEN', !!email))
  }, [email])

  const handleNextPress = async () => {
    if (!email || email === '' || !email.match(mailformat)) {
      return Alert.alert(translate('signupEmail.pleaseEnterValidEmail'))
    }
    await mutateUpdateUserProfile({ email })
  }

  const handleSkipPress = async () => {
    await mutateUpdateUserProfile({})
  }

  return (
    <>
      <SignUpTemplate
        title={translate('signupEmail.whatisYourEmail')}
        disabled={email.trim().length < 3}
        loading={loadingUpdateUserProfile}
        onNextPress={handleNextPress}>
        <SignUpTemplateSubText>
          {translate('signupEmail.weuseToRecoverAccount')}
        </SignUpTemplateSubText>
        <SignUpEmailContainer>
          {(!email || email === '') && (
            <SignUpEmailText>
              {translate('signupEmail.emailExample')}
            </SignUpEmailText>
          )}
          <Input
            mt={24}
            textContentType="emailAddress"
            value={email}
            testID={testAutomationIds.testInputEmail}
            onChangeText={setEmail}
            autoCapitalize="none"
            style={styles.inputStyle}
            autoFocus
          />
        </SignUpEmailContainer>
        <SignUpSkipContainer
          onPress={handleSkipPress}
          testID={testAutomationIds.testSkipEmail}
          style={{
            bottom: inputPadding,
          }}>
          <SignUpSkipText
            style={{
              color:
                email && email !== '' ? theme.colors.black : theme.colors.grey3,
            }}>
            {translate('common.skip')}
          </SignUpSkipText>
        </SignUpSkipContainer>
      </SignUpTemplate>

      <ProgressBar progress={progress} />
    </>
  )
}

export default SignUpEmailScreen

const styles = StyleSheet.create({
  inputStyle: { flex: 1, fontSize: IS_BIG_SCREEN ? 38 : 34 },
})
