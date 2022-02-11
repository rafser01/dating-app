import React from 'react'
import { useState, useEffect } from 'react'
import { useMutation } from 'react-query'
import { NativeStackNavigationProp } from 'react-native-screens/native-stack'
import * as Amplitude from 'expo-analytics-amplitude'

import { updateUserProfile } from '../../fetchers/users'
import {
  TUserUpdateRequest,
  TUser,
  TMatchOption,
} from '../../fetchers/users.types'
import SignUpTemplate from '../../templates/SignUpTemplate'
import messageHandler from '../../utils/message-handler'
import SelectMode from '../../components/SelectMode'
import { AuthParamList } from '../../navigation/Auth.navigator'
import ProgressBar from '../../components/ProgressBar'
import { AMPLITUDE_PICK_MODE } from '../../constants/amplitude'

export interface SignUpGoToMassProps {
  navigation: NativeStackNavigationProp<AuthParamList>
}

const SignUpModeScreen = ({ navigation }: SignUpGoToMassProps) => {
  const [option, setOption] = useState<TMatchOption>()
  const [progress, setProgress] = useState<number>(4)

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
        Amplitude.setUserPropertiesAsync({ mode: option })
        navigation.navigate(
          response.pending_signup_step || 'SIGN_UP_PHOTOS_SCREEN'
        )
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err: any) => {
        messageHandler.danger(JSON.stringify(err.response.data), false)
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
        title="Pick a mode"
        loading={loadingUpdateUserProfile}
        disabled={option === undefined}
        onNextPress={handleNext}>
        <SelectMode
          onChange={(option) => {
            setOption(option)
            Amplitude.logEventAsync(AMPLITUDE_PICK_MODE)
          }}
        />
      </SignUpTemplate>

      <ProgressBar progress={progress} />
    </>
  )
}

export default SignUpModeScreen
