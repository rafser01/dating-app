import React, { useCallback } from 'react'
import { Keyboard } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import { KeyboardAvoidingView, Platform } from 'react-native'
import { useQuery } from 'react-query'
import { Text } from 'react-native-paper'

import DiscoverProfile from '../../components/DiscoverProfile'
import InputChat from '../../components/InputChat'
import { useSendbirdContext } from '../../contexts/senbird'
import { ProfileProps } from './Profile.props'
import {
  ProfileContainer,
  ProfileInputContainer,
  ProfileCenteredText,
} from './Profile.styled'
import { TConversation } from '../../fetchers/conversations.types'
import { getMe, getUserProfile } from '../../fetchers/users'
import { TUser } from '../../fetchers/users.types'

const ProfileScreen = ({ navigation, route }: ProfileProps) => {
  const { data: authUser } = useQuery<TUser, Error>(['Me'], () => getMe())
  const conversation: TConversation = route.params.conversation
  const conversationUserChat = conversation.members.find(
    (member) => member.user_id !== authUser?.id
  )

  const { data: conversationUser } = useQuery<TUser, Error>(
    ['UserProfile', conversationUserChat?.user_id],
    () => getUserProfile(conversationUserChat?.user_id || ''),
    {
      enabled: !!conversationUserChat,
    }
  )

  const isDeleted =
    !conversationUserChat || (conversationUser && conversationUser.deleted)

  const { sendMessage } = useSendbirdContext()

  const handleSend = useCallback(
    async (message: string) => {
      if (conversationUser) {
        sendMessage({
          message,
          channelUrl: conversation.channel_url,
          conversationUser,
        })
      }
      setTimeout(() => {
        navigation.navigate('CHATS_SCREEN')
        Keyboard.dismiss()
      }, 500)
    },
    [conversation]
  )

  if (!conversationUser && !isDeleted) {
    // TODO: loading
    return null
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1 }}
      contentContainerStyle={{ flex: 1 }}
      keyboardVerticalOffset={130}>
      {isDeleted ? (
        <ProfileContainer>
          <ProfileCenteredText>
            <Text>
              {conversationUser?.first_name || 'User'} has deleted their account
            </Text>
          </ProfileCenteredText>
        </ProfileContainer>
      ) : (
        <>
          <ProfileContainer>
            <ScrollView>
              <DiscoverProfile user={conversationUser} hideUserTitle />
            </ScrollView>
          </ProfileContainer>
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
        </>
      )}
    </KeyboardAvoidingView>
  )
}

export default ProfileScreen
