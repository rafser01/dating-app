import React from 'react'
import { TUser } from '../../fetchers/users.types'

import ChatList from '../../components/ChatList'
import EmptySection from '../../components/EmptySection'

import { useSendbirdContext } from '../../contexts/senbird'
import { MatchesProps } from './Matches.props'
import { MatchesContainer, MatchesEmptyContainer } from './Matches.styled'
import MessageIcon from '../../assets/icons/message.png'

const MatchesScreen = ({ navigation }: MatchesProps) => {
  const { setCurrentUserChannel, matchList } = useSendbirdContext()

  const handleChatPress = (
    conversationUser: TUser,
    channelUrl: string | undefined
  ) => {
    if (channelUrl) setCurrentUserChannel(channelUrl)
    navigation.push('MESSAGES_NAVIGATOR', {
      conversationUser: conversationUser,
    })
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
        <ChatList users={matchList} onChatPress={handleChatPress} />
      )}
    </MatchesContainer>
  )
}

export default MatchesScreen
