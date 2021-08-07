import React from 'react'
import { Keyboard } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import DiscoverProfile from '../../components/DiscoverProfile'
import InputChat from '../../components/InputChat'
import { useConversationContext } from '../../contexts/conversation'
import { ProfileProps } from './Profile.props'
import { ProfileContainer, ProfileInputContainer } from './Profile.styled'

const ProfileScreen = ({ navigation }: ProfileProps) => {
  const { selectedUser } = useConversationContext()

  const handleSend = () => {
    Keyboard.dismiss()
    navigation.navigate('CHATS_SCREEN')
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
