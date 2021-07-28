import React from 'react'
import { FlatList } from 'react-native'
import { User } from '../../models'
import ChatItem from '../ChatItem'
import { ChatListProps } from './ChatList.props'

const ChatList = ({ users, onChatPress }: ChatListProps) => {
  return (
    <FlatList
      data={users}
      renderItem={user => (
        <ChatItem
          user={user.item}
          onSelected={(user: User) => onChatPress(user)}
        />
      )}
      keyExtractor={item => item.id}
    />
  )
}

export default ChatList
