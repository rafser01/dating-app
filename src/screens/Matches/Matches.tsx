import React from 'react'

import { useSelector } from 'react-redux'

import ChatList from '../../components/ChatList'
import { MessageListShimmer } from '../../components/MessageList/Shimmer'
import EmptySection from '../../components/EmptySection'

import { MatchesProps } from './Matches.props'
import { MatchesContainer, MatchesEmptyContainer } from './Matches.styled'
import MessageIcon from '../../assets/icons/message.png'
import { TConversation } from '../../fetchers/conversations.types'

import { RootState } from '../../store'
const MatchesScreen = ({ navigation }: MatchesProps) => {
  const { conversations, isConversationsLoading } = useSelector(
    (state: RootState) => state.matches
  )
  const { user } = useSelector((state: RootState) => state.auth)

  const handleChatPress = (conversation: TConversation) => {
    navigation.push('MESSAGES_NAVIGATOR', {
      conversation,
    })
  }

  if (!user) {
    // TODO: loading
    return null
  }
  if (
    isConversationsLoading &&
    conversations?.data &&
    conversations?.data.length < 1
  )
    return <MessageListShimmer />

  return (
    <MatchesContainer>
      {!conversations || conversations?.data?.length == 0 ? (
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
          conversations={conversations.data}
          onChatPress={handleChatPress}
        />
      )}
    </MatchesContainer>
  )
}

export default MatchesScreen
