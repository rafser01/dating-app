import React from 'react'
import { View } from 'react-native'
import { Chat } from '../../models/message.model'
import MatchesEmptyState from '../../screens/Matches/components/MatchesEmptyState'
import ChatItem from '../ChatItem/ChatItem'
import { FlatListProps } from './FlatList.props'

const FlatList = ({ chats }: FlatListProps) => {
  return chats && chats.length > 0 ? (
    chats.map((chat: Chat, index) => (
      <View key={`chat_${index}`}>
        <ChatItem chat={chat} />
      </View>
    ))
  ) : (
    <MatchesEmptyState />
  )
}

export default FlatList
