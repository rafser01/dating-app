import React, { useCallback } from 'react'
import { Keyboard } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import * as Amplitude from 'expo-analytics-amplitude'
import { useMutation, useQuery } from 'react-query'

import { pushNotificationNewMessage, getMe } from '../../fetchers/users'
import {
  TPushNotificationNewMessageRequest,
  TUser,
} from '../../fetchers/users.types'
import DiscoverProfile from '../../components/DiscoverProfile'
import InputChat from '../../components/InputChat'
import { useSendbirdContext } from '../../contexts/senbird'
import { ProfileProps } from './Profile.props'
import { ProfileContainer, ProfileInputContainer } from './Profile.styled'

import { AMPLITUDE_MESSAGE_SENT_EVENT } from '../../constants/amplitude'

const ProfileScreen = ({ navigation, route }: ProfileProps) => {
  const conversationUser = route.params.conversationUser

  const { data: authUser } = useQuery<TUser, Error>(['Me'], () => getMe())

  const { currentChannel, fetchMessages, sendMessage, channels } =
    useSendbirdContext()

  const { mutate: mutatePushNotificationNewMessage } = useMutation(
    (body: TPushNotificationNewMessageRequest) =>
      pushNotificationNewMessage(body)
  )

  const handleSend = useCallback(
    async (message: string) => {
      if (currentChannel) {
        sendMessage({ message, channelUrl: currentChannel })
        Amplitude.logEventWithPropertiesAsync(AMPLITUDE_MESSAGE_SENT_EVENT, {
          sender: authUser,
          recipient: conversationUser,
        })
        const channel = channels[currentChannel]
        if (channel) {
          fetchMessages(channels[currentChannel])
        }
      }
      setTimeout(() => {
        navigation.navigate('CHATS_SCREEN')
        Keyboard.dismiss()
      }, 500)
    },
    [channels, currentChannel]
  )

  return (
    <ProfileContainer>
      <ScrollView>
        <DiscoverProfile userId={conversationUser.id} hideUserTitle />
      </ScrollView>
      <ProfileInputContainer>
        <InputChat
          onSend={async (message: string) => {
            if (!conversationUser) {
              return
            }
            await handleSend(message)
            await mutatePushNotificationNewMessage({
              user_id: conversationUser.id,
            })
          }}
          manualKeyboard
        />
      </ProfileInputContainer>
    </ProfileContainer>
  )
}

export default ProfileScreen
