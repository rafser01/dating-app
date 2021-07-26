import React from 'react'

import {
  MatchesEmptyStateContainer,
  MatchesEmptyStateText,
  MatchesEmptyStateIcon,
} from './MatchesEmptyState.styled'

import MessagesIcon from '../../../../assets/icons/messages-inversed.png'

const MatchesEmptyState = () => {
  return (
    <MatchesEmptyStateContainer>
      <MatchesEmptyStateIcon source={MessagesIcon} />
      <MatchesEmptyStateText>
        {`You're new here! No matches yet.
Keep liking people to start chatting!
        `}
      </MatchesEmptyStateText>
    </MatchesEmptyStateContainer>
  )
}

export default MatchesEmptyState
