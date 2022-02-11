import React from 'react'
import { useState, useEffect } from 'react'
import { useMutation } from 'react-query'
import * as Amplitude from 'expo-analytics-amplitude'

import { updateUserProfile } from '../../fetchers/users'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'
import ProgressBar from '../../components/ProgressBar'
import SignUpTemplate from '../../templates/SignUpTemplate'
import messageHandler from '../../utils/message-handler'
import { SignUpGoToMassProps } from './SignUpGoToMass.props'
import {
  UserGoToMassStepButton,
  UserGoToMassStepContainerButtons,
  UserGoToMassStepButtonText,
} from './SignUpGoToMass.styled'
import { AMPLITUDE_MASS_ATTENDANCE } from '../../constants/amplitude'

const SignUpGoToMassScreen = ({ navigation }: SignUpGoToMassProps) => {
  const [disabled] = useState(false)
  const [selectedGoToMass, setSelectedGoToMass] = useState<
    | 'DAILY'
    | 'WEEKLY'
    | 'MOST WEEKS'
    | 'MAJOR HOLIDAYS'
    | `I'M NOT PRACTICING`
    | `I'M NOT CATHOLIC`
  >()
  const [progress, setProgress] = useState(3)

  const {
    mutate: mutateUpdateUserProfile,
    isLoading: loadingUpdateUserProfile,
  } = useMutation(
    (body: TUserUpdateRequest) =>
      updateUserProfile({
        ...body,
        pending_signup_step: 'SIGN_UP_MODE_SCREEN',
      }),
    {
      onSuccess: (response: TUser) => {
        Amplitude.setUserPropertiesAsync({ mass_attendance: selectedGoToMass })
        navigation.navigate(
          response.pending_signup_step || 'SIGN_UP_MODE_SCREEN'
        )
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err: any) => {
        messageHandler.danger(JSON.stringify(err.response.data), false)
      },
    }
  )

  useEffect(() => {
    if (selectedGoToMass && progress < 4) {
      setProgress(progress + 1)
    }
  }, [selectedGoToMass])

  const handleNext = async () => {
    await mutateUpdateUserProfile({
      go_to_mass: selectedGoToMass,
    })
  }

  return (
    <>
      <SignUpTemplate
        title="How often do you go to mass?"
        disabled={disabled || !selectedGoToMass}
        loading={loadingUpdateUserProfile}
        onNextPress={handleNext}
        closeIcon={false}>
        <UserGoToMassStepContainerButtons>
          <UserGoToMassStepButton
            onPress={() => {
              setSelectedGoToMass('DAILY')
              Amplitude.logEventWithPropertiesAsync(AMPLITUDE_MASS_ATTENDANCE, {
                mass_attendance: 'DAILY',
              })
            }}
            touched={selectedGoToMass === 'DAILY'}>
            <UserGoToMassStepButtonText touched={selectedGoToMass === 'DAILY'}>
              Daily
            </UserGoToMassStepButtonText>
          </UserGoToMassStepButton>

          <UserGoToMassStepButton
            onPress={() => {
              setSelectedGoToMass('WEEKLY')
              Amplitude.logEventWithPropertiesAsync(AMPLITUDE_MASS_ATTENDANCE, {
                mass_attendance: 'WEEKLY',
              })
            }}
            touched={selectedGoToMass === 'WEEKLY'}>
            <UserGoToMassStepButtonText touched={selectedGoToMass === 'WEEKLY'}>
              Weekly
            </UserGoToMassStepButtonText>
          </UserGoToMassStepButton>

          <UserGoToMassStepButton
            onPress={() => {
              setSelectedGoToMass('MOST WEEKS')
              Amplitude.logEventWithPropertiesAsync(AMPLITUDE_MASS_ATTENDANCE, {
                mass_attendance: 'MOST WEEKS',
              })
            }}
            touched={selectedGoToMass === 'MOST WEEKS'}>
            <UserGoToMassStepButtonText
              touched={selectedGoToMass === 'MOST WEEKS'}>
              Most Weeks
            </UserGoToMassStepButtonText>
          </UserGoToMassStepButton>

          <UserGoToMassStepButton
            onPress={() => {
              setSelectedGoToMass('MAJOR HOLIDAYS')
              Amplitude.logEventWithPropertiesAsync(AMPLITUDE_MASS_ATTENDANCE, {
                mass_attendance: 'MAJOR HOLIDAYS',
              })
            }}
            touched={selectedGoToMass === 'MAJOR HOLIDAYS'}>
            <UserGoToMassStepButtonText
              touched={selectedGoToMass === 'MAJOR HOLIDAYS'}>
              Major Holidays
            </UserGoToMassStepButtonText>
          </UserGoToMassStepButton>

          <UserGoToMassStepButton
            onPress={() => {
              setSelectedGoToMass(`I'M NOT PRACTICING`)
              Amplitude.logEventWithPropertiesAsync(AMPLITUDE_MASS_ATTENDANCE, {
                mass_attendance: `I'M NOT PRACTICING`,
              })
            }}
            touched={selectedGoToMass === `I'M NOT PRACTICING`}>
            <UserGoToMassStepButtonText
              touched={selectedGoToMass === `I'M NOT PRACTICING`}>
              I&apos;m not practicing
            </UserGoToMassStepButtonText>
          </UserGoToMassStepButton>

          <UserGoToMassStepButton
            onPress={() => {
              setSelectedGoToMass(`I'M NOT CATHOLIC`)
              Amplitude.logEventWithPropertiesAsync(AMPLITUDE_MASS_ATTENDANCE, {
                mass_attendance: `I'M NOT CATHOLIC`,
              })
            }}
            touched={selectedGoToMass === `I'M NOT CATHOLIC`}>
            <UserGoToMassStepButtonText
              touched={selectedGoToMass === `I'M NOT CATHOLIC`}>
              I&apos;m not catholic
            </UserGoToMassStepButtonText>
          </UserGoToMassStepButton>
        </UserGoToMassStepContainerButtons>
      </SignUpTemplate>

      <ProgressBar progress={progress} />
    </>
  )
}

export default SignUpGoToMassScreen
