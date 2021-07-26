import React from 'react'
import { FlatList } from 'react-native'
import { Chat } from '../../models/chat.model'
import ChatItem from '../ChatItem'
import { ChatListProps } from './ChatList.props'

const ChatList = ({ chats, onChatPress }: ChatListProps) => {
  return (
    <FlatList
      data={chats}
      renderItem={chat => (
        <ChatItem
          chat={chat.item}
          onSelected={(chat: Chat) => onChatPress(chat)}
        />
      )}
      keyExtractor={item => item.id}
    />
  )
}

export default ChatList
