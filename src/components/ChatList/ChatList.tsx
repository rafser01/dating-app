import React from 'react'
import { FlatList } from 'react-native'
import { TUser } from '../../fetchers/users.types'
import ChatItem from '../ChatItem'
import { ChatListProps } from './ChatList.props'

const ChatList = ({
  users,
  onChatPress,
  setLastUnreadMessages,
}: ChatListProps) => {
  return (
    <FlatList
      data={users}
      renderItem={(user) => (
        <ChatItem
          user={user.item}
          onSelected={(
            conversationUser: TUser,
            channelUrl: string | undefined
          ) => onChatPress(conversationUser, channelUrl)}
          setLastUnreadMessages={setLastUnreadMessages}
        />
      )}
      keyExtractor={(item, i) => `${item && item.user_id}-${i}`}
    />
  )
}

export default ChatList
