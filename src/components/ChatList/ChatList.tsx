import React from 'react'
import { View } from 'react-native'
import { Avatar } from 'react-native-paper'
import { Message } from '../../models/message.model'
import Divider from '../Divider'
import { ChatListProps } from './ChatList.props'

import {
  ChatListContainer,
  ChatListMessage,
  ChatListTextContainer,
  ChatListTitle,
} from './ChatList.styled'

const ChatList = ({ chats, onSelected }: ChatListProps) => {
  return chats.map((chat: Message, index) => (
    <View key={`chat_${index}`}>
      <ChatListContainer onPress={() => onSelected()}>
        <Avatar.Image
          size={60}
          source={{
            uri: chat.photo,
          }}
        />
        <ChatListTextContainer>
          <ChatListTitle read={chat.read}>
            {chat.firstName} {chat.lastName}
          </ChatListTitle>
          <ChatListMessage read={chat.read}>
            {chat.lastMessage
              ? chat.lastMessage
              : `You invited ${chat.firstName} to start the chat.`}
          </ChatListMessage>
        </ChatListTextContainer>
      </ChatListContainer>
      <Divider mt={7.5} ml={12} mr={11} />
    </View>
  ))
}

export default ChatList
