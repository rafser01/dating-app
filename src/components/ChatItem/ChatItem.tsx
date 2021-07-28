import React, { useEffect } from 'react'
import { View } from 'react-native'
import { Avatar } from 'react-native-paper'
import {
  ChatItemContainer,
  ChatItemTextContainer,
  ChatItemTitle,
  ChatItemMessage,
} from '../ChatItem/ChatItem.styled'
import { ChatItemProps } from './ChatItem.props'
import Divider from '../Divider'
import { useUserImageContext } from '../../contexts/user-image'
import { useConversationContext } from '../../contexts/conversation'
import { find } from 'lodash'

const ChatItem = ({ user, onSelected }: ChatItemProps) => {
  const { conversations } = useConversationContext()
  const { getUserImages, usersImages } = useUserImageContext()
  const currentConversation =
    conversations && find(conversations, { channel_url: user.channel_url })
  const lastMessage = currentConversation && currentConversation.last_message
  const unreadMessage =
    currentConversation && !!currentConversation.unread_message_count
  const avatar =
    usersImages[user.user_id] &&
    usersImages[user.user_id].length > 0 &&
    usersImages[user.user_id][0].url

  useEffect(() => {
    if (!avatar) {
      (async () => {
        await getUserImages(user.user_id)
      })()
    }
  }, [usersImages])

  const handleSelected = () => {
    onSelected(user)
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
