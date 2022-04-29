import React from 'react'
import { View } from 'react-native'
import { useQueryClient } from 'react-query'

import {
  ChatItemContainer,
  ChatItemTextContainer,
  ChatItemTitle,
  ChatItemMessage,
} from '../ChatItem/ChatItem.styled'
import Divider from '../Divider'
import { useSendbirdContext } from '../../contexts/senbird'
import { ChatItemProps } from './ChatItem.props'
import ChatItemAvatar from './components/ChatItemAvatar'

const ChatItem = ({ authUser, conversation, onSelected }: ChatItemProps) => {
  const queryClient = useQueryClient()
  const { channels } = useSendbirdContext()
  const currentConversation = conversation
  const lastMessage = currentConversation.last_message
  const conversationUser = currentConversation.members.find(
    (member) => member.user_id !== authUser.id
  )
  const isDeleted = !conversationUser

  const handleSelected = async () => {
    onSelected()

    const channel_url = currentConversation.channel_url
    const channel = channel_url && channels[channel_url]
    if (channel) {
      await channel.markAsRead(() => {
        queryClient.invalidateQueries(['Counters'])
      })
    }
  }

  return (
    <View>
      <ChatItemContainer onPress={handleSelected}>
        {conversationUser && (
          <ChatItemAvatar conversationsUser={conversationUser} />
        )}
        <ChatItemTextContainer>
          <ChatItemTitle read={currentConversation.unread_message_count === 0}>
            {isDeleted ? 'Deleted User' : conversationUser?.nickname}
          </ChatItemTitle>
          {lastMessage && (
            <ChatItemMessage
              read={currentConversation.unread_message_count === 0}
              numberOfLines={1}>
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
