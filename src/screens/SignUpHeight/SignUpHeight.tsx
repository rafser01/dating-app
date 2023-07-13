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
import { Platform } from 'react-native'
import { Box } from '../../components/Box'

import { WheelPicker } from 'react-native-wheel-picker-android'
import { convertToFeetAndInches, generateRange } from '../../utils/Signup.Utils'
import { ampli } from '../../ampli'

const minHeight = 4 * 12 // 4 feet
const maxHeight = 7 * 12 // 7 feet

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
        ampli.fillHeight({ height: selectedHeight })
        navigation.navigate(
          response.pending_signup_step || 'SIGN_UP_SINGLE_ANSWER_SCREEN',
          {
            version: SignUpSingleAnswerVersion.WORK,
            typeOfEdit: 'sign_up',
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
        {Platform.OS == 'ios' ? (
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
        ) : (
          <Box flex={1} alignItems="center" marginTop={'xxxl'}>
            <WheelPicker
              selectedItem={2}
              data={inches.map((i) => convertToFeetAndInches(i))}
              onItemSelected={(i) => {
                setSelectedHeight(inches[i])
              }}
              isCyclic={true}
              itemTextSize={20}
            />
          </Box>
        )}
      </SignUpTemplate>

      <ProgressBar progress={progress} />
    </>
  )
}

export default SignUpHeightScreen
