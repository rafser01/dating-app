import React from 'react'
import { Keyboard } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import DiscoverProfile from '../../components/DiscoverProfile'
import InputChat from '../../components/InputChat'
import { useConversationContext } from '../../contexts/conversation'
import { useSendbirdContext } from '../../contexts/senbird'
import { ProfileProps } from './Profile.props'
import { ProfileContainer, ProfileInputContainer } from './Profile.styled'

const ProfileScreen = ({ navigation }: ProfileProps) => {
  const { selectedUser } = useConversationContext()
  const { getConversations } = useConversationContext()
  const { currentChannel, fetchMessages, sendMessage, channels } =
    useSendbirdContext()

  const handleSend = async (message: string) => {
    if (currentChannel) {
      sendMessage({ message, channelUrl: currentChannel })
      fetchMessages(channels[currentChannel])
      await getConversations().then(() => {
        navigation.navigate('CHATS_SCREEN')
        Keyboard.dismiss()
      })
    }
  }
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
