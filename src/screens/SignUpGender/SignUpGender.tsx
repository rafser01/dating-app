import React from 'react'
import { useState, useEffect } from 'react'
import { useMutation } from 'react-query'
import * as Amplitude from 'expo-analytics-amplitude'

import { updateUserProfile } from '../../fetchers/users'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'

import ProgressBar from '../../components/ProgressBar'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpGenderProps } from './SignUpGender.props'

import {
  UserGenderStepText,
  UserGenderStepButton,
  UserGenderStepContainerButtons,
  UserGenderStepButtonText,
} from './SignUpGender.styled'
import { AMPLITUDE_PICK_GENDER } from '../../constants/amplitude'
import { testAutomationIds } from '../../constants/testConfig'

const SignUpGenderScreen = ({ navigation }: SignUpGenderProps) => {
  const [disabled] = useState(false)
  const [selectedGender, setSelectedGender] = useState<'MALE' | 'FEMALE'>()
  const [progress, setProgress] = useState(2)

  const {
    mutate: mutateUpdateUserProfile,
    isLoading: loadingUpdateUserProfile,
  } = useMutation(
    (body: TUserUpdateRequest) =>
      updateUserProfile({
        ...body,
        pending_signup_step: 'SIGN_UP_GO_TO_MASS_SCREEN',
      }),
    {
      onSuccess: (response: TUser) => {
        Amplitude.setUserPropertiesAsync({ gender: selectedGender })
        navigation.navigate(
          response.pending_signup_step || 'SIGN_UP_GO_TO_MASS_SCREEN'
        )
      },
    }
  )

  useEffect(() => {
    if (selectedGender && progress < 3) {
      setProgress(progress + 1)
    }
  }, [selectedGender])

  const handleNext = async () => {
    await mutateUpdateUserProfile({
      gender: selectedGender,
    })
  }

  return (
    <>
      <SignUpTemplate
        title="What’s your gender?"
        disabled={disabled || !selectedGender}
        loading={loadingUpdateUserProfile}
        onNextPress={handleNext}
        closeIcon={false}>
        <UserGenderStepContainerButtons>
          <UserGenderStepButton
            testID={testAutomationIds.testMaleButton}
            onPress={() => {
              setSelectedGender('MALE')
              Amplitude.logEventWithPropertiesAsync(AMPLITUDE_PICK_GENDER, {
                gender: 'MALE',
              })
            }}
            touched={selectedGender === 'MALE'}>
            <UserGenderStepButtonText touched={selectedGender === 'MALE'}>
              Man
            </UserGenderStepButtonText>
          </UserGenderStepButton>

          <UserGenderStepButton
            testID={testAutomationIds.testFemaleButton}
            onPress={() => {
              setSelectedGender('FEMALE')
              Amplitude.logEventWithPropertiesAsync(AMPLITUDE_PICK_GENDER, {
                gender: 'FEMALE',
              })
            }}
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

      <ProgressBar progress={progress} />
    </>
  )
}

export default SignUpGenderScreen
