import React from 'react'
import { useState, useEffect } from 'react'
import { useMutation } from 'react-query'

import { updateUserProfile } from '../../fetchers/users'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpWelcomeScreenProps } from './SignUpWelcomeScreen.props'
import { translate } from '../../i18n'
import { ampli } from '../../ampli'
import { useDispatch } from 'react-redux'
import { AppDispatch, setUser } from '../../store'

const SignUpWelcomeScreen = ({ navigation }: SignUpWelcomeScreenProps) => {
  const [disabled] = useState(false)
  const [progress, setProgress] = useState(3)
  const dispatch = useDispatch<AppDispatch>()
  const {
    mutate: mutateUpdateUserProfile,
    isLoading: loadingUpdateUserProfile,
  } = useMutation(
    (body: TUserUpdateRequest) =>
      updateUserProfile({
        ...body,
        pending_signup_step: 'SIGN_UP_PHOTOS_SCREEN',
      }),
    {
      onSuccess: (response: TUser) => {
        dispatch(setUser(response))
        ampli.identify(undefined, { mass_attendance: selectedGoToMass })

        navigation.navigate(
          'SIGN_UP_PHOTOS_SCREEN'
          // response.pending_signup_step || 'SIGN_UP_PHOTOS_SCREEN'
        )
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
        title={translate('signupWelcomeScreen.title')}
        disabled={disabled || !selectedGoToMass}
        loading={loadingUpdateUserProfile}
        onNextPress={handleNext}
        closeIcon={false}></SignUpTemplate>
    </>
  )
}

export default SignUpWelcomeScreen
