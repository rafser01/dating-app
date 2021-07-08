import React from 'react'
import { View, Text } from 'react-native'
// import { MatchesProps } from './Matches.props'

import MatchesEmptyState from './components/MatchesEmptyState'

const MatchesScreen = () => {
  return (
    <View>
      <MatchesEmptyState />
    </View>
  )
}

export default MatchesScreen
