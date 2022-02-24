import React from 'react'
import { useState, useEffect } from 'react'
import { useMutation } from 'react-query'
import * as Amplitude from 'expo-analytics-amplitude'

import { updateUserProfile } from '../../fetchers/users'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpNameProps } from './SignUpName.props'
import Input from '../../components/Input'
import {
  SignUpPhoneNameContainer,
  SignUpTemplateSubText,
} from './SignUpName.styled'
import messageHandler from '../../utils/message-handler'
import ProgressBar from '../../components/ProgressBar'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'
import { AMPLITUDE_FILL_NAME } from '../../constants/amplitude'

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
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err: any) => {
        messageHandler.danger(JSON.stringify(err.response.data), false)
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

  // console.log({IS_TINY_SCREEN})

  return (
    <>
      <SignUpTemplate
        title="What's your name?"
        disabled={name.trim().length < 3}
        loading={loadingUpdateUserProfile}
        onNextPress={handleNextPress}>
        <SignUpTemplateSubText>
          {`No background checks are conducted`}
        </SignUpTemplateSubText>
        <SignUpPhoneNameContainer>
          <Input
            mt={24}
            value={name}
            onChangeText={(name: string) => {
              setName(name)
            }}
            style={{ flex: 1, fontSize: IS_BIG_SCREEN ? 38 : 34 }}
            autoFocus
          />
        </SignUpPhoneNameContainer>
      </SignUpTemplate>

      <ProgressBar progress={progress} />
    </>
  )
}

export default SignUpNameScreen
