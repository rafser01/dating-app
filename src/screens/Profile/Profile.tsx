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
  return (
    <ProfileContainer>
      <ScrollView>
        <DiscoverProfile userId={selectedUser} hideUserTitle />
      </ScrollView>
      <ProfileInputContainer>
        <InputChat
          manualKeyboard
          onSend={(message: string) => {
            navigation.navigate('CHATS_SCREEN')
            Keyboard.dismiss()
          }}
        />
      </ProfileInputContainer>
    </ProfileContainer>
  )
}

export default ProfileScreen
