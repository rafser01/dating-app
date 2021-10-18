import React, { useCallback, useEffect } from 'react'
import { Keyboard } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import DiscoverProfile from '../../components/DiscoverProfile'
import InputChat from '../../components/InputChat'
import { useConversationContext } from '../../contexts/conversation'
import { useSendbirdContext } from '../../contexts/senbird'
import { ProfileProps } from './Profile.props'
import { ProfileContainer, ProfileInputContainer } from './Profile.styled'
import * as Amplitude from 'expo-analytics-amplitude'
import { AMPLITUDE_MESSAGE_SENT_EVENT } from '../../constants/amplitude'

const ProfileScreen = ({ navigation }: ProfileProps) => {
  const { selectedUser } = useConversationContext()
  const { currentChannel, fetchMessages, sendMessage, channels } =
    useSendbirdContext()

  const handleSend = useCallback(
    async (message: string) => {
      if (currentChannel) {
        sendMessage({ message, channelUrl: currentChannel })
        const channel = channels[currentChannel]
        if (channel) {
          fetchMessages(channels[currentChannel])
        }
      }
      await Amplitude.logEventAsync(AMPLITUDE_MESSAGE_SENT_EVENT).then(() => {
        setTimeout(() => {
          navigation.navigate('CHATS_SCREEN')
          Keyboard.dismiss()
        }, 500)
      })
    },
    [channels, currentChannel]
  )

  return (
    <ProfileContainer>
      <ScrollView>
        <DiscoverProfile userId={selectedUser} hideUserTitle />
      </ScrollView>
      <ProfileInputContainer>
        <InputChat onSend={handleSend} manualKeyboard />
      </ProfileInputContainer>
    </ProfileContainer>
  )
}

export default ProfileScreen
