import React from 'react'
import { FlatList } from 'react-native'
import ChatItem from '../ChatItem'
import { ChatListProps } from './ChatList.props'

const ChatList = ({ users, onChatPress }: ChatListProps) => {
  return (
    <FlatList
      data={users}
      renderItem={(user) => (
        <ChatItem
          user={user.item}
          onSelected={(user, avatar) => onChatPress(user, avatar)}
        />
      )}
      keyExtractor={(item, i) => `${item && item.user_id}-${i}`}
    />
  )
}

export default ChatList
