import React from 'react'
import { useState } from 'react'
import { useMutation, useQuery } from 'react-query'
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
import DisableNotificationsModal from '../../components/DisableNotificationsModal'

const SignUpNotificationScreen = ({ navigation }: SignUpNotificationProps) => {
  const [isEnabled, setIsEnabled] = useState<boolean | null>(null)
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false)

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
      Amplitude.logEventWithPropertiesAsync(
        AMPLITUDE_PICK_NOTIFICATION_PREFERENCE,
        {
          notifications: isEnabled,
        }
      )
      navigation.navigate(
        response.pending_signup_step || 'SIGN_UP_WAITLIST_SCREEN'
      )
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (err: any) => {
      messageHandler.danger(JSON.stringify(err.response.data), false)
    },
  })

  const handleNextPress = async (isEnabledValue?: boolean) => {
    const enabled = isEnabledValue !== undefined ? isEnabledValue : isEnabled
    if (enabled === null || !user) {
      return
    }

    const nextStep = user.is_enabled_region
      ? 'SIGN_UP_NAME_SCREEN'
      : 'SIGN_UP_WAITLIST_SCREEN'

    await mutateUpdateUserProfile({
      push_enabled_new_likes: enabled,
      push_enabled_new_matches: enabled,
      push_enabled_new_messages: enabled,
      email_enabled_new_likes: enabled,
      email_enabled_new_matches: enabled,
      email_enabled_new_messages: enabled,
      pending_signup_step: nextStep,
    })
  }

  return (
    <SignUpTemplate
      title="Never miss a message from someone great"
      disabled={isEnabled === null}
      loading={loadingUser || loadingUpdateUserProfile}
      onNextPress={handleNextPress}>
      <DisableNotificationsModal
        visible={showConfirmModal}
        onOk={() => {
          setIsEnabled(true)
          setShowConfirmModal(false)
        }}
        onClose={async (isReload) => {
          setShowConfirmModal(false)
          if (isReload) {
            await handleNextPress(false)
          }
        }}
      />
      {!showConfirmModal && (
        <SignUpNotificationContainer>
          <SignUpNotificationButton
            style={{
              backgroundColor:
                isEnabled === null || !isEnabled ? '#f6f6f6' : '#842BD7',
            }}
            onPress={() => {
              setIsEnabled(true)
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
              setShowConfirmModal(true)
            }}>
            <SignUpNotificationText
              style={{
                color: isEnabled === null || isEnabled ? 'black' : 'white',
              }}>
              Disable notifications
            </SignUpNotificationText>
          </SignUpNotificationButton>
        </SignUpNotificationContainer>
      )}
    </SignUpTemplate>
  )
}

export default SignUpNotificationScreen
