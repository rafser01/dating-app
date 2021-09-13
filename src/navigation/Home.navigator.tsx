import { createStackNavigator } from '@react-navigation/stack'
import React from 'react'
import { User } from '../models'
import DiscoverScreen from '../screens/Discover'

import ItsAMatchScreen from '../screens/ItsAMatch'
import { palette } from '../theme/palette'

export type HomeParamList = {
  DISCOVER_SCREEN: undefined
  ITS_A_MATCH_SCREEN: {
    matchedUser: User
    goBackTo?: 'DISCOVER_SCREEN'
  }
}

const Stack = createStackNavigator<HomeParamList>()
export function HomeNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="DISCOVER_SCREEN"
      screenOptions={{
        headerShown: false,
        cardStyle: {
          backgroundColor: palette.background,
        },
      }}>
      <Stack.Screen name="DISCOVER_SCREEN" component={DiscoverScreen} />
      <Stack.Screen name="ITS_A_MATCH_SCREEN" component={ItsAMatchScreen} />
    </Stack.Navigator>
  )
}
