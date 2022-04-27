import React, { useCallback } from 'react'
import { Keyboard } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import * as Amplitude from 'expo-analytics-amplitude'
import { KeyboardAvoidingView, Platform } from 'react-native'

import DiscoverProfile from '../../components/DiscoverProfile'
import InputChat from '../../components/InputChat'
import { useSendbirdContext } from '../../contexts/senbird'
import { ProfileProps } from './Profile.props'
import {
  ProfileContainer,
  ProfileInputContainer,
  ProfileCenteredText,
} from './Profile.styled'

import { AMPLITUDE_SEND_MESSAGE } from '../../constants/amplitude'
import { Text } from 'react-native-paper'

const ProfileScreen = ({ navigation, route }: ProfileProps) => {
  const conversationUser = route.params.conversationUser

  const { currentChannel, fetchMessages, sendMessage, channels } =
    useSendbirdContext()

  const handleSend = useCallback(
    async (message: string) => {
      if (currentChannel) {
        sendMessage({
          message,
          channelUrl: currentChannel,
          recipientUserId: conversationUser.id,
        })
        Amplitude.logEventWithPropertiesAsync(AMPLITUDE_SEND_MESSAGE, {
          mode: conversationUser.match_mode,
          location: conversationUser.location,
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
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1 }}
      contentContainerStyle={{ flex: 1 }}
      keyboardVerticalOffset={130}>
      <ProfileContainer>
        {!conversationUser.deleted ? (
          <ScrollView>
            <DiscoverProfile user={conversationUser} hideUserTitle />
          </ScrollView>
        ) : (
          <ProfileCenteredText>
            <Text>{conversationUser.first_name} has deleted their account</Text>
          </ProfileCenteredText>
        )}
      </ProfileContainer>
      {!conversationUser.deleted && (
        <ProfileInputContainer>
          <InputChat
            onSend={async (message: string) => {
              if (!conversationUser) {
                return
              }
              await handleSend(message)
            }}
          />
        </ProfileInputContainer>
      )}
    </KeyboardAvoidingView>
  )
}

export default ProfileScreen
