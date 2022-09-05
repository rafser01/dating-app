import React, { useState } from 'react'
import { ActivityIndicator, FlatList } from 'react-native'

import ChatItem from '../ChatItem'
import { ChatListProps } from './ChatList.props'
import { useDispatch, useSelector } from 'react-redux'
import {
  getConversationsThunk,
  setConversations,
} from '../../store/matches/Match.slice'
import { AppDispatch, RootState } from '../../store'
import { getConversations } from '../../fetchers/conversations'

const ChatList = ({ authUser, onChatPress }: ChatListProps) => {
  const dispatch = useDispatch<AppDispatch>()
  const { isConversationsLoading, conversations } = useSelector(
    (state: RootState) => state.matches
  )
  const [loading, setloading] = useState(false)
  const onRefresh = () => {
    dispatch(getConversationsThunk())
  }

  const handleLoadMore = async () => {
    // If total_count > conversation.length then call the api again and
    // Update the offset with conversation.length
    // Get The response and put the data into setConversations.
    if (!(conversations?.total_count && conversations?.data)) return

    if (conversations?.total_count > conversations?.data?.length) {
      setloading(true)
      const conv = await getConversations(conversations?.data?.length)
      conv.data = [...(conversations?.data || []), ...conv.data]
      dispatch(setConversations(conv))
      setloading(false)
    }
  }
  return (
    <FlatList
      data={conversations?.data}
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
      onEndReached={handleLoadMore}
      onEndReachedThreshold={0}
      ListFooterComponent={<ActivityIndicator animating={loading} />}
    />
  )
}

export default ChatList
