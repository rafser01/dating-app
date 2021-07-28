import React from 'react'
import { Keyboard } from 'react-native'

import { ScrollView } from 'react-native-gesture-handler'
import DiscoverProfile from '../../components/DiscoverProfile'
import InputChat from '../../components/InputChat'
import { ProfileProps } from './Profile.props'

import { ProfileContainer, ProfileInputContainer } from './Profile.styled'

const ProfileScreen = ({ navigation }: ProfileProps) => {
  return (
    <ProfileContainer>
      <ScrollView>
        <DiscoverProfile
          userId={'30a6266e-5e94-4cde-9eee-554b085d29c5'}
          hideUserTitle
        />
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
