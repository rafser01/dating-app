import React from 'react'
import { TUser } from '../../fetchers/users.types'
import { useQuery } from 'react-query'

import { getMe } from '../../fetchers/users'
import ChatList from '../../components/ChatList'
import { MessageListShimmer } from '../../components/MessageList/Shimmer'

import EmptySection from '../../components/EmptySection'
import { useSendbirdContext } from '../../contexts/senbird'

import { MatchesProps } from './Matches.props'
import { MatchesContainer, MatchesEmptyContainer } from './Matches.styled'
import MessageIcon from '../../assets/icons/message.png'
import {
  TConversation,
  TConversationResponse,
} from '../../fetchers/conversations.types'
import { getConversations } from '../../fetchers/conversations'

const MatchesScreen = ({ navigation }: MatchesProps) => {
  const { channels } = useSendbirdContext()
  const channelIds = Object.keys(channels)
  const { data: authUser } = useQuery<TUser, Error>(['Me'], () => getMe())
  const { data: conversationsData, isLoading } = useQuery<
    TConversationResponse,
    Error
  >(['Conversations'], () => getConversations())

  const matchList =
    conversationsData?.data?.filter(
      (channel: TConversation) =>
        !!channel.members.find(
          (member) =>
            member.user_id === authUser?.id &&
            channelIds.includes(channel.channel_url)
        )
    ) || []

  const handleChatPress = (conversation: TConversation) => {
    navigation.push('MESSAGES_NAVIGATOR', {
      conversation,
    })
  }

  if (!authUser) {
    // TODO: loading
    return null
  }

  if (isLoading || matchList.length === 0) return <MessageListShimmer />

  return (
    <MatchesContainer>
      {matchList.length === 0 ? (
        <MatchesEmptyContainer>
          <EmptySection
            message="You’re new here! No messages yet. Keep liking people to start chatting!"
            image={MessageIcon}
            size={80}
          />
        </MatchesEmptyContainer>
      ) : (
        <ChatList
          authUser={authUser}
          conversations={matchList}
          onChatPress={handleChatPress}
        />
      )}
    </MatchesContainer>
  )
}

export default MatchesScreen
