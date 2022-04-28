import React from 'react'
import { TUser } from '../../fetchers/users.types'
import { useQuery } from 'react-query'

import { getMe } from '../../fetchers/users'
import ChatList from '../../components/ChatList'
import EmptySection from '../../components/EmptySection'

import { useSendbirdContext } from '../../contexts/senbird'
import { MatchesProps } from './Matches.props'
import { MatchesContainer, MatchesEmptyContainer } from './Matches.styled'
import MessageIcon from '../../assets/icons/message.png'
import { TConversation } from '../../fetchers/conversations.types'

const MatchesScreen = ({ navigation }: MatchesProps) => {
  const { data: authUser } = useQuery<TUser, Error>(['Me'], () => getMe())
  const { matchList } = useSendbirdContext()

  const handleChatPress = (conversation: TConversation) => {
    navigation.push('MESSAGES_NAVIGATOR', {
      conversation,
    })
  }

  if (!authUser) {
    // TODO: loading
    return null
  }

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
