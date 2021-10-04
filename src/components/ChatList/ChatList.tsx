import React from 'react'
import { FlatList } from 'react-native'
import { ConversationMember } from '../../models/conversation-member.model'
import ChatItem from '../ChatItem'
import { ChatListProps } from './ChatList.props'

const ChatList = ({ users, onChatPress }: ChatListProps) => {
  return (
    <FlatList
      data={users}
      renderItem={user => (
        <ChatItem
          user={user.item}
          onSelected={(user: ConversationMember) => onChatPress(user)}
        />
      )}
      keyExtractor={(item, i) => `${item && item.user_id}-${i}`}
    />
  )
}

export default ChatList
