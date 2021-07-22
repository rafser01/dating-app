import React from 'react'
import { View } from 'react-native'
import { Chat } from '../../models/message.model'
import ChatItem from '../ChatItem/ChatItem'
import { ChatListProps } from './ChatList.props'

const ChatList = ({ chats }: ChatListProps) => {
  return chats.map((chat: Chat, index) => (
    <View key={`chat_${index}`}>
      <ChatItem chat={chat} />
    </View>
  ))
}

export default ChatList
