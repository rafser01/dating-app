import React, { useEffect } from 'react'
import { useQuery } from 'react-query'
import { useDispatch } from 'react-redux'
import { useSelector } from 'react-redux'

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
import { RootState } from '../../store'
import { setConversations } from '../../store/matches'

const MatchesScreen = ({ navigation }: MatchesProps) => {
  const { channels } = useSendbirdContext()
  const channelIds = Object.keys(channels)
  const dispatch = useDispatch()
  const { conversations } = useSelector((state: RootState) => state.matches)
  const { user } = useSelector((state: RootState) => state.auth)

  const { data: conversationsData, isLoading } = useQuery<
    TConversationResponse,
    Error
  >(['Conversations'], () => getConversations())

  useEffect(() => {
    if (!conversationsData) return
    const matchList =
      conversationsData?.data?.filter(
        (channel: TConversation) =>
          !!channel.members.find(
            (member) =>
              member.user_id === user?.id &&
              channelIds.includes(channel.channel_url)
          )
      ) || []
    if (Array.isArray(matchList)) {
      dispatch(setConversations(matchList))
    }
  }, [conversationsData, isLoading])

  const handleChatPress = (conversation: TConversation) => {
    navigation.push('MESSAGES_NAVIGATOR', {
      conversation,
    })
  }

  if (!user) {
    // TODO: loading
    return null
  }

  if (isLoading) return <MessageListShimmer />

  return (
    <MatchesContainer>
      {conversations.length === 0 ? (
        <MatchesEmptyContainer>
          <EmptySection
            message="You’re new here! No messages yet. Keep liking people to start chatting!"
            image={MessageIcon}
            size={80}
          />
        </MatchesEmptyContainer>
      ) : (
        <ChatList
          authUser={user}
          conversations={conversations}
          onChatPress={handleChatPress}
        />
      )}
    </MatchesContainer>
  )
}

export default MatchesScreen
