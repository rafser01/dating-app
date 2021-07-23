import React from 'react'
import { TouchableOpacity } from 'react-native'
import { Chat } from '../../models/message.model'
import MatchesEmptyState from '../../screens/Matches/components/MatchesEmptyState'
import ChatItem from '../ChatItem/ChatItem'
import { FlatListProps } from './FlatList.props'

const FlatList = ({ chats, onSelected }: FlatListProps) => {
  return chats && chats.length > 0 ? (
    chats.map((chat: Chat, index) => (
      <TouchableOpacity key={`chat_${index}`} onPress={onSelected}>
        <ChatItem chat={chat} />
      </TouchableOpacity>
    ))
  ) : (
    <MatchesEmptyState />
  )
}

export default FlatList
