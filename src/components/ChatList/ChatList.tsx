import React from 'react'
import { FlatList } from 'react-native'

import ChatItem from '../ChatItem'
import { ChatListProps } from './ChatList.props'
import { useDispatch, useSelector } from 'react-redux'
import { getConversationsThunk } from '../../store/matches/Match.slice'
import { AppDispatch, RootState } from '../../store'

const ChatList = ({ authUser, conversations, onChatPress }: ChatListProps) => {
  const dispatch = useDispatch<AppDispatch>()
  const { isConversationsLoading } = useSelector(
    (state: RootState) => state.matches
  )

  const onRefresh = () => {
    dispatch(getConversationsThunk())
  }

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
      onRefresh={onRefresh}
      refreshing={isConversationsLoading}
    />
  )
}

export default ChatList
