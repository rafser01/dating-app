import React from 'react'

import {
  MatchesEmptyStateContainer,
  MatchesEmptyStateText,
} from './MatchesEmptyState.styled'
const MatchesEmptyState = () => {
  return (
    <MatchesEmptyStateContainer>
      <MatchesEmptyStateText>
        {`You're new here! No matches yet.
Keep swiping to get matches!
        `}
      </MatchesEmptyStateText>
    </MatchesEmptyStateContainer>
  )
}

export default MatchesEmptyState
