import React from 'react'
import { useState, useEffect } from 'react'
import { useMutation } from 'react-query'
import * as Amplitude from 'expo-analytics-amplitude'
import { StyleSheet } from 'react-native'
import { updateUserProfile } from '../../fetchers/users'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpNameProps } from './SignUpName.props'
import Input from '../../components/Input'
import { SignUpPhoneNameContainer } from './SignUpName.styled'
import ProgressBar from '../../components/ProgressBar'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'
import { AMPLITUDE_FILL_NAME } from '../../constants/amplitude'
import { testAutomationIds } from '../../constants/testConfig'
import { translate } from '../../i18n'

const SignUpNameScreen = ({ navigation }: SignUpNameProps) => {
  const [name, setName] = useState('')
  const [progress, setProgress] = useState(0.5)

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
        Amplitude.setUserPropertiesAsync({ name })
        Amplitude.logEventAsync(AMPLITUDE_FILL_NAME)
        navigation.navigate(
          response.pending_signup_step || 'SIGN_UP_BIRTHDAY_SCREEN'
        )
      },
    }
  )

  useEffect(() => {
    if (name && progress < 1) {
      setProgress(progress + 1)
    }
  }, [name])

  const handleNextPress = async () => {
    const fullName = name.split(' ').filter((item) => item !== '')
    await mutateUpdateUserProfile({
      first_name: fullName[0],
      last_name:
        fullName.length > 1 ? fullName.slice(1, fullName.length).join(' ') : '',
    })
  }

  return (
    <>
      <SignUpTemplate
        title={translate('signupName.whatIsYourName')}
        disabled={name.trim().length < 3}
        loading={loadingUpdateUserProfile}
        onNextPress={handleNextPress}
        subtext={translate('signupName.whatShouldYourMatchesCallYou')}>
        <SignUpPhoneNameContainer>
          <Input
            testID={testAutomationIds.testNameField}
            mt={24}
            value={name}
            onChangeText={(name: string) => {
              setName(name)
            }}
            style={styles.inputStyle}
            autoFocus
          />
        </SignUpPhoneNameContainer>
      </SignUpTemplate>

      <ProgressBar progress={progress} />
    </>
  )
}

export default SignUpNameScreen

const styles = StyleSheet.create({
  inputStyle: { flex: 1, fontSize: IS_BIG_SCREEN ? 38 : 34 },
})
