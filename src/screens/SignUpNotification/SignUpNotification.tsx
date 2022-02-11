import React from 'react'
import { useState } from 'react'
import { useMutation, useQuery } from 'react-query'
import { Alert } from 'react-native'
import * as Amplitude from 'expo-analytics-amplitude'

import { getMe, updateUserProfile } from '../../fetchers/users'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpNotificationProps } from './SignUpNotification.props'
import {
  SignUpNotificationContainer,
  SignUpNotificationButton,
  SignUpNotificationText,
} from './SignUpNotification.styled'
import messageHandler from '../../utils/message-handler'
import { AMPLITUDE_PICK_NOTIFICATION_PREFERENCE } from '../../constants/amplitude'

const SignUpNotificationScreen = ({ navigation }: SignUpNotificationProps) => {
  const [isEnabled, setIsEnabled] = useState<boolean | null>(null)

  const { data: user, isLoading: loadingUser } = useQuery<TUser, Error>(
    ['Me'],
    () => getMe()
  )

  const {
    mutate: mutateUpdateUserProfile,
    isLoading: loadingUpdateUserProfile,
  } = useMutation((body: TUserUpdateRequest) => updateUserProfile(body), {
    onSuccess: (response: TUser) => {
      Amplitude.setUserPropertiesAsync({ notifications: isEnabled })
      navigation.navigate(
        response.pending_signup_step || 'SIGN_UP_WAITLIST_SCREEN'
      )
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (err: any) => {
      messageHandler.danger(JSON.stringify(err.response.data), false)
    },
  })

  const handleNextPress = async () => {
    if (isEnabled === null || !user) {
      return
    }

    const nextStep = user.is_enabled_region
      ? 'SIGN_UP_NAME_SCREEN'
      : 'SIGN_UP_WAITLIST_SCREEN'

    await mutateUpdateUserProfile({
      push_enabled_new_likes: isEnabled,
      push_enabled_new_matches: isEnabled,
      push_enabled_new_messages: isEnabled,
      email_enabled_new_likes: isEnabled,
      email_enabled_new_matches: isEnabled,
      email_enabled_new_messages: isEnabled,
      pending_signup_step: nextStep,
    })
  }

  return (
    <SignUpTemplate
      title="Never miss a message from someone great"
      disabled={isEnabled === null}
      loading={loadingUser || loadingUpdateUserProfile}
      onNextPress={handleNextPress}>
      <SignUpNotificationContainer>
        <SignUpNotificationButton
          style={{
            backgroundColor:
              isEnabled === null || !isEnabled ? '#f6f6f6' : '#842BD7',
          }}
          onPress={() => {
            Alert.alert(
              'Are you sure?',
              'Are you sure you want to enable notifications?',
              [
                {
                  text: 'Cancel',
                  style: 'cancel',
                },
                {
                  text: 'OK',
                  onPress: () => {
                    Amplitude.logEventWithPropertiesAsync(
                      AMPLITUDE_PICK_NOTIFICATION_PREFERENCE,
                      {
                        notifications: true,
                      }
                    )
                    setIsEnabled(true)
                  },
                },
              ]
            )
          }}>
          <SignUpNotificationText
            style={{
              color: isEnabled === null || !isEnabled ? 'black' : 'white',
            }}>
            Enable notifications
          </SignUpNotificationText>
        </SignUpNotificationButton>
        <SignUpNotificationButton
          style={{
            backgroundColor:
              isEnabled === null || isEnabled ? '#f6f6f6' : '#842BD7',
          }}
          onPress={() => {
            Amplitude.logEventWithPropertiesAsync(
              AMPLITUDE_PICK_NOTIFICATION_PREFERENCE,
              {
                notifications: false,
              }
            )
            setIsEnabled(false)
          }}>
          <SignUpNotificationText
            style={{
              color: isEnabled === null || isEnabled ? 'black' : 'white',
            }}>
            Disable notifications
          </SignUpNotificationText>
        </SignUpNotificationButton>
      </SignUpNotificationContainer>
    </SignUpTemplate>
  )
}

export default SignUpNotificationScreen
