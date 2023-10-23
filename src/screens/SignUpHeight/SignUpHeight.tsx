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

import { SignUpSingleAnswerVersion } from '../SignUpSingleAnswer'
import { onboardingProgress } from '../../service/helper'
import { StyleSheet } from 'react-native'

import { ampli } from '../../ampli'

import { Box } from '../../components/Box'
import { HeightPicker } from '../../components/WheelPicker'
import { AlwaysVisibleLabel } from '../../components/EditProfileComponents/AlwaysVisibleLabel'
import { addAuthBreadCrumbs } from '../../utils/sentry'
import { SCREEN_HEIGHT } from '../../constants'

const SignUpHeightScreen = ({ navigation }: SignUpHeightProps) => {
  const [disabled] = useState(false)
  const [selectedHeight, setSelectedHeight] = useState(65)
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
        addAuthBreadCrumbs('SIGN_UP_HEIGHT_SCREEN', 'click', 'Fill Height', {
          click: selectedHeight,
        })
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
        <Box>
          <HeightPicker
            selectedValue={null}
            onValueChange={setSelectedHeight}
          />
        </Box>
        <Box
          position="absolute"
          top={SCREEN_HEIGHT * 0.55}
          style={styles.alwaysOnVisible}>
          <AlwaysVisibleLabel />
        </Box>
      </SignUpTemplate>

      <ProgressBar progress={progress} />
    </>
  )
}

const styles = StyleSheet.create({
  alwaysOnVisible: { width: '110%', flex: 1, paddingHorizontal: 20 },
})

export default SignUpHeightScreen
