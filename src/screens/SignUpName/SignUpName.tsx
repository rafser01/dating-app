import React from 'react'
import { useState, useEffect } from 'react'
import { useMutation } from 'react-query'
import { StyleSheet } from 'react-native'
import { updateUserProfile } from '../../fetchers/users'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpNameProps } from './SignUpName.props'
import Input from '../../components/Input'
import { SignUpPhoneNameContainer } from './SignUpName.styled'
import ProgressBar from '../../components/ProgressBar'

import { testAutomationIds } from '../../constants/testConfig'
import { translate } from '../../i18n'
import { ampli } from '../../ampli'
import { useDispatch } from 'react-redux'
import { AppDispatch, setUser } from '../../store'
import { onboardingProgress } from '../../service/helper'
import { addAuthBreadCrumbs } from '../../utils/sentry'
import { dynamicCSS } from '../../utils/styleUtils'
import { palette } from '../../theme'

const SignUpNameScreen = ({ navigation }: SignUpNameProps) => {
  const [name, setName] = useState('')
  const [progress, setProgress] = useState(
    onboardingProgress('SIGN_UP_NAME_SCREEN', false)
  )
  const dispatch = useDispatch<AppDispatch>()
  const {
    mutate: mutateUpdateUserProfile,
    isLoading: loadingUpdateUserProfile,
  } = useMutation(
    (body: TUserUpdateRequest) =>
      updateUserProfile({
        ...body,
        pending_signup_step: 'SIGN_UP_EMAIL_SCREEN',
      }),
    {
      onSuccess: (response: TUser) => {
        dispatch(setUser(response))
        ampli.identify(undefined, { name })
        ampli.fillName()
        navigation.navigate(
          response.pending_signup_step || 'SIGN_UP_EMAIL_SCREEN'
        )
      },
    }
  )

  useEffect(() => {
    setProgress(onboardingProgress('SIGN_UP_NAME_SCREEN', !!name))
  }, [name])

  const handleNextPress = async () => {
    addAuthBreadCrumbs('SIGN_UP_NAME_SCREEN', 'click', 'NEXT')
    await mutateUpdateUserProfile({
      first_name: name,
    })
  }

  return (
    <>
      <SignUpTemplate
        title={translate('signupName.whatIsYourName')}
        disabled={name.trim().length < 3}
        loading={loadingUpdateUserProfile}
        onNextPress={handleNextPress}
        closeIcon={false}
        subtext={translate('signupName.whatShouldYourMatchesCallYou')}
        contentStyle={dynamicCSS('paddingHorizontal', 20)}>
        <SignUpPhoneNameContainer>
          <Input
            testID={testAutomationIds.testNameField}
            mt={24}
            value={name}
            onChangeText={(name: string) => {
              setName(name)
              addAuthBreadCrumbs('SIGN_UP_NAME_SCREEN', 'input', 'Fill Name', {
                input: name,
              })
            }}
            placeholder={translate('signupName.firstNameRequired')}
            placeholderTextColor={palette.white5}
            style={styles.inputStyle(name)}
            autoFocus
          />
        </SignUpPhoneNameContainer>
      </SignUpTemplate>

      <ProgressBar
        text="NO BACKGROUND CHECKS ARE CONDUCTED"
        progress={progress}
      />
    </>
  )
}

export default SignUpNameScreen

const styles = StyleSheet.create({
  inputStyle: (name: string) => ({
    flex: 1,
    fontSize: name?.length ? 30 : 24,
    fontStyle: name?.length ? 'normal' : 'italic',
    marginTop: 50,
    fontFamily: name?.length ? 'Poppins-SemiBold' : 'Poppins-Medium',
  }),
})
