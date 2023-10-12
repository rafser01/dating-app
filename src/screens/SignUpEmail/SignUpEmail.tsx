import React from 'react'
import { useState, useEffect } from 'react'
import { Alert, StyleSheet, Platform, KeyboardEvent } from 'react-native'
import { useMutation } from 'react-query'
import { setAdjustResize, setAdjustPan } from 'rn-android-keyboard-adjust'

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
import { Box } from '../../components/Box'
import { dynamicCSS } from '../../utils/styleUtils'
import { RestyleText } from '../../components/ReStyleText'
import { useKeyboardEvent } from '../../hooks/use-keyboard-event/useKeyboardEvent'
import { addAuthBreadCrumbs } from '../../utils/sentry'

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
      onError: (e) => {
        addAuthBreadCrumbs('SIGN_UP_EMAIL_SCREEN', 'error', 'api response', {
          error: e,
        })
        return Alert.alert(translate('signupEmail.emailAlreadyInUse'))
      },
    }
  )
  useKeyboardEvent({
    onKeyBoardWillShow: (e: KeyboardEvent) => {
      if (Platform.OS == 'ios') {
        setInputPadding(e.endCoordinates.height - 20)
      }
    },
    onKeyboardWillHide: () => {
      if (Platform.OS == 'ios') {
        setInputPadding(0)
      }
    },
  })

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

  useEffect(() => {
    if (Platform.OS == 'android') {
      setAdjustResize()
    }
    return () => {
      if (Platform.OS == 'android') {
        setAdjustPan()
      }
    }
  }, [])

  return (
    <>
      <SignUpTemplate
        title={translate('signupEmail.whatisYourEmail')}
        disabled={email.trim().length < 3}
        loading={loadingUpdateUserProfile}
        onNextPress={handleNextPress}>
        <Box>
          <RestyleText marginHorizontal={'five'} fontSize={15} color="grey">
            {translate('signupEmail.weuseToRecoverAccount')}
          </RestyleText>
        </Box>
        <SignUpEmailContainer>
          {(!email || email === '') && (
            <SignUpEmailText style={dynamicCSS('marginTop', 50)}>
              {translate('signupEmail.emailExample')}
            </SignUpEmailText>
          )}
          <Input
            mt={45}
            textContentType="emailAddress"
            value={email}
            testID={testAutomationIds.testInputEmail}
            onChangeText={(text) => {
              setEmail(text)
              addAuthBreadCrumbs(
                'SIGN_UP_EMAIL_SCREEN',
                'input',
                'Fill Email Address',
                { input: text }
              )
            }}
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
