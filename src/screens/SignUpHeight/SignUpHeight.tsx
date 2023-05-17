import React from 'react'
import { useState, useEffect } from 'react'
import { useMutation } from 'react-query'

import { updateUserProfile } from '../../fetchers/users'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'

import ProgressBar from '../../components/ProgressBar'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpHeightProps } from './SignUpHeightProps.props'

import { translate } from '../../i18n'
// import { ampli } from '../../ampli'
import { useDispatch } from 'react-redux'
import { AppDispatch, setUser } from '../../store'
import { Picker } from '@react-native-picker/picker'
import { SignUpSingleAnswerVersion } from '../SignUpSingleAnswer'
import { onboardingProgress } from '../../service/helper'

const minHeight = 4 * 12 // 4 feet
const maxHeight = 7 * 12 // 7 feet

const generateRange = (min: number, max: number) => {
  const result: number[] = []

  for (let i = min; i <= max; i++) {
    result.push(i)
  }

  return result
}

function convertToFeetAndInches(inches: number): string {
  const feet = Math.floor(inches / 12)
  const remainingInches = inches % 12

  const feetString = feet > 0 ? `${feet}'` : ''
  const inchesString = remainingInches > 0 ? `${remainingInches}''` : "0''"

  return `${feetString} ${inchesString}`.trim()
}

const inches = generateRange(minHeight, maxHeight)

const SignUpHeightScreen = ({ navigation }: SignUpHeightProps) => {
  const [disabled] = useState(false)
  const [selectedHeight, setSelectedHeight] = useState(5 * 12)
  const [progress, setProgress] = useState(
    onboardingProgress('SIGN_UP_HEIGHT_SCREEN', false)
  )
  const dispatch = useDispatch<AppDispatch>()
  const {
    mutate: mutateUpdateUserProfile,
    isLoading: loadingUpdateUserProfile,
  } = useMutation(
    (body: TUserUpdateRequest) =>
      updateUserProfile({
        ...body,
        pending_signup_step: 'SIGN_UP_SINGLE_ANSWER_SCREEN',
      }),
    {
      onSuccess: (response: TUser) => {
        dispatch(setUser(response))
        // ampli.identify(undefined, { height: selectedHeight })

        navigation.navigate(
          response.pending_signup_step || 'SIGN_UP_SINGLE_ANSWER_SCREEN',
          {
            version: SignUpSingleAnswerVersion.WORK,
          }
        )
      },
    }
  )

  const handleNext = async () => {
    await mutateUpdateUserProfile({
      height: selectedHeight,
    })
  }

  useEffect(() => {
    setProgress(onboardingProgress('SIGN_UP_HEIGHT_SCREEN', selectedHeight))
  }, [selectedHeight])

  return (
    <>
      <SignUpTemplate
        title={translate('signupHowTallAreYou.howTallAreYou')}
        disabled={disabled || !selectedHeight}
        loading={loadingUpdateUserProfile}
        onNextPress={handleNext}
        closeIcon={false}>
        <Picker
          selectedValue={selectedHeight}
          onValueChange={(itemValue) => setSelectedHeight(itemValue)}>
          {inches.map((i) => {
            return (
              <Picker.Item
                key={i}
                label={convertToFeetAndInches(i)}
                value={i}
              />
            )
          })}
        </Picker>
      </SignUpTemplate>

      <ProgressBar progress={progress} />
    </>
  )
}

export default SignUpHeightScreen
