import React from 'react'
import { useState, useEffect } from 'react'
import { useMutation } from 'react-query'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'

import { updateUserProfile } from '../../fetchers/users'
import {
  TUserUpdateRequest,
  TUser,
  TMatchOption,
} from '../../fetchers/users.types'
import SignUpTemplate from '../../templates/SignUpTemplate'
import SelectMode from '../../components/SelectMode'
import { AuthParamList } from '../../navigation/Auth.navigator'
import ProgressBar from '../../components/ProgressBar'
import { translate } from '../../i18n'
import { ampli } from '../../ampli'
import { AppDispatch, setUser } from '../../store'
import { useDispatch } from 'react-redux'

export interface SignUpGoToMassProps {
  navigation: NativeStackNavigationProp<AuthParamList>
}

const SignUpModeScreen = ({ navigation }: SignUpGoToMassProps) => {
  const [option, setOption] = useState<TMatchOption>()
  const [progress, setProgress] = useState<number>(4)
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
        ampli.identify(undefined, { mode: option })
        navigation.navigate(
          response.pending_signup_step || 'SIGN_UP_PHOTOS_SCREEN'
        )
      },
    }
  )

  useEffect(() => {
    if (option && progress < 5) {
      setProgress(progress + 1)
    }
  }, [option])

  const handleNext = async () => {
    await mutateUpdateUserProfile({
      match_mode: option,
    })
  }

  return (
    <>
      <SignUpTemplate
        title={translate('common.pickMode')}
        loading={loadingUpdateUserProfile}
        disabled={option === undefined}
        onNextPress={handleNext}>
        <SelectMode
          onChange={(option) => {
            setOption(option)
            ampli.pickMode({ mode: option })
          }}
        />
      </SignUpTemplate>

      <ProgressBar progress={progress} />
    </>
  )
}

export default SignUpModeScreen
