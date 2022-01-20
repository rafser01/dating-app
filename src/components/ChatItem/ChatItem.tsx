import React, { useEffect } from 'react'
import { Text, View } from 'react-native'
import { Avatar } from 'react-native-paper'
import {
  ChatItemContainer,
  ChatItemTextContainer,
  ChatItemTitle,
  ChatItemMessage,
} from '../ChatItem/ChatItem.styled'
import { ChatItemProps } from './ChatItem.props'
import Divider from '../Divider'
import { useConversationContext } from '../../contexts/conversation'
import { find } from 'lodash'
import { useUserProfile, useUserContext } from '../../contexts/user'

const ChatItem = ({ user, onSelected }: ChatItemProps) => {
  const { conversations } = useConversationContext()
  const userProfile = useUserProfile(user.user_id)
  const { getUserProfile } = useUserContext()
  const currentConversation =
    conversations && find(conversations, { channel_url: user.channel_url })
  const lastMessage = currentConversation && currentConversation.last_message
  const unreadMessage =
    currentConversation && !!currentConversation.unread_message_count
  const avatar =
    userProfile && userProfile.images.length > 0 && userProfile.images[0].url

  useEffect(() => {
    if (!userProfile) getUserProfile(user.user_id)
  }, [userProfile])

  const handleSelected = () => {
    onSelected(user, avatar)
  }

  return (
    <View>
      <ChatItemContainer onPress={handleSelected}>
        {avatar && (
          <Avatar.Image
            size={60}
            source={{
              uri: avatar,
            }}
          />
        )}
        <ChatItemTextContainer>
          <ChatItemTitle read={!unreadMessage}>{user.nickname}</ChatItemTitle>
          {lastMessage && (
            <ChatItemMessage read={!unreadMessage}>
              {lastMessage?.message}
            </ChatItemMessage>
          )}
        </ChatItemTextContainer>
      </ChatItemContainer>
      <Divider mt={7.5} ml={12} mr={11} />
    </View>
  )
}

export default ChatItem
