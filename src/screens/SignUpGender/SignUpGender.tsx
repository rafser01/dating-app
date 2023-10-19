import React from 'react'
import { useState, useEffect } from 'react'
import { useMutation } from 'react-query'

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
import { testAutomationIds } from '../../constants/testConfig'
import { translate } from '../../i18n'
import { ampli } from '../../ampli'
import { useDispatch } from 'react-redux'
import { AppDispatch, setUser } from '../../store'
import { onboardingProgress } from '../../service/helper'
import { addAuthBreadCrumbs } from '../../utils/sentry'

const SignUpGenderScreen = ({ navigation }: SignUpGenderProps) => {
  const [disabled] = useState(false)
  const [selectedGender, setSelectedGender] = useState<'MALE' | 'FEMALE'>()
  const [progress, setProgress] = useState(
    onboardingProgress('SIGN_UP_GENDER_SCREEN', false)
  )
  const dispatch = useDispatch<AppDispatch>()
  const {
    mutate: mutateUpdateUserProfile,
    isLoading: loadingUpdateUserProfile,
  } = useMutation(
    (body: TUserUpdateRequest) =>
      updateUserProfile({
        ...body,
        pending_signup_step: 'SIGN_UP_HEIGHT_SCREEN',
      }),
    {
      onSuccess: (response: TUser) => {
        dispatch(setUser(response))
        // ampli.identify(undefined, { gender: selectedGender })

        navigation.navigate(
          response.pending_signup_step || 'SIGN_UP_HEIGHT_SCREEN'
        )
      },
    }
  )

  const handleNext = async () => {
    await mutateUpdateUserProfile({
      gender: selectedGender,
    })
    addAuthBreadCrumbs('SIGN_UP_GENDER_SCREEN', 'click', 'NEXT')
  }

  useEffect(() => {
    setProgress(onboardingProgress('SIGN_UP_GENDER_SCREEN', selectedGender))
  }, [selectedGender])

  return (
    <>
      <SignUpTemplate
        title={translate('signupGender.whatIsYourGender')}
        disabled={disabled || !selectedGender}
        loading={loadingUpdateUserProfile}
        onNextPress={handleNext}
        closeIcon={false}>
        <UserGenderStepContainerButtons>
          <UserGenderStepButton
            testID={testAutomationIds.testMaleButton}
            onPress={() => {
              setSelectedGender('MALE')
              ampli.pickGender({ gender: 'MALE' })
              addAuthBreadCrumbs(
                'SIGN_UP_GENDER_SCREEN',
                'click',
                'Pick Gender',
                { click: 'MALE' }
              )
            }}
            touched={selectedGender === 'MALE'}>
            <UserGenderStepButtonText touched={selectedGender === 'MALE'}>
              {translate('signupGender.man')}
            </UserGenderStepButtonText>
          </UserGenderStepButton>

          <UserGenderStepButton
            testID={testAutomationIds.testFemaleButton}
            onPress={() => {
              setSelectedGender('FEMALE')
              ampli.pickGender({ gender: 'FEMALE' })
              addAuthBreadCrumbs(
                'SIGN_UP_GENDER_SCREEN',
                'click',
                'Pick Gender',
                { click: 'FEMALE' }
              )
            }}
            touched={selectedGender === 'FEMALE'}>
            <UserGenderStepButtonText touched={selectedGender === 'FEMALE'}>
              {translate('signupGender.women')}
            </UserGenderStepButtonText>
          </UserGenderStepButton>
        </UserGenderStepContainerButtons>

        <UserGenderStepText color="paragraph" size={16}>
          {translate('signupGender.cantBeChangedLater')}
        </UserGenderStepText>
      </SignUpTemplate>

      <ProgressBar progress={progress} />
    </>
  )
}

export default SignUpGenderScreen
