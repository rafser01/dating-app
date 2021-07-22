import React from 'react'
import { TouchableOpacity } from 'react-native'
import { Chat } from '../../models/message.model'
import ChatItem from '../ChatItem/ChatItem'
import { ChatListProps } from './ChatList.props'

const ChatList = ({ chats, onSelected }: ChatListProps) => {
  return chats.map((chat: Chat, index) => (
    <TouchableOpacity key={`chat_${index}`} onPress={onSelected}>
      <ChatItem chat={chat} />
    </TouchableOpacity>
  ))
}

export default ChatList
