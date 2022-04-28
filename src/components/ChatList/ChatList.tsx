import React from 'react'
import { FlatList } from 'react-native'

import ChatItem from '../ChatItem'
import { ChatListProps } from './ChatList.props'

const ChatList = ({ authUser, conversations, onChatPress }: ChatListProps) => {
  return (
    <FlatList
      data={conversations}
      renderItem={(conversation) => (
        <ChatItem
          authUser={authUser}
          conversation={conversation.item}
          onSelected={() => onChatPress(conversation.item)}
        />
      )}
      keyExtractor={(conversation, i) =>
        `${conversation && conversation.channel_url}-${i}`
      }
    />
  )
}

export default ChatList
