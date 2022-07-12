import React, { useEffect } from 'react'
import { View } from 'react-native'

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
import { useSelector } from 'react-redux'
import { RootState } from '../../store'

const ChatItem = ({ authUser, conversation, onSelected }: ChatItemProps) => {
  const { user } = useSelector((state: RootState) => state.auth)
  const { conversations } = useSelector((state: RootState) => state.matches)
  const { setUser, setConversations } = useSendbirdContext()
  const currentConversation = conversation
  const lastMessage = currentConversation.last_message
  const otherUser = currentConversation.members.find(
    (member) => member.user_id !== authUser.id
  )
  const isDeleted = !otherUser

  useEffect(() => {
    if (user) {
      setUser(user)
    }
    if (conversations) {
      setConversations(conversations)
    }
  }, [user?.id, conversations])

  return (
    <View>
      <ChatItemContainer onPress={onSelected}>
        {otherUser && <ChatItemAvatar conversationsUser={otherUser} />}
        <ChatItemTextContainer>
          <ChatItemTitle read={currentConversation.unread_message_count === 0}>
            {isDeleted ? 'Deleted User' : otherUser?.nickname}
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
