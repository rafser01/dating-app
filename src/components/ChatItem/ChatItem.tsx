import React from 'react'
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

const ChatItem = ({ chat, onSelected }: ChatItemProps) => {
  const handleSelected = () => {
    onSelected(chat)
  }

  return (
    <View>
      <ChatItemContainer onPress={handleSelected}>
        <Avatar.Image
          size={60}
          source={{
            uri: chat.photo,
          }}
        />
        <ChatItemTextContainer>
          <ChatItemTitle read={chat.read}>
            {chat.firstName} {chat.lastName}
          </ChatItemTitle>
          <ChatItemMessage read={chat.read}>
            {chat.lastMessage
              ? chat.lastMessage
              : `You invited ${chat.firstName} to start the chat.`}
          </ChatItemMessage>
        </ChatItemTextContainer>
      </ChatItemContainer>
      <Divider mt={7.5} ml={12} mr={11} />
    </View>
  )
}

export default ChatItem
