import { createStackNavigator } from '@react-navigation/stack'
import React from 'react'
import DiscoverScreen from '../screens/Discover'
import ItsAMatchScreen from '../screens/ItsAMatch'
import { palette } from '../theme/palette'
import TabHeader from './components/TabHeader'

export type HomeParamList = {
  DISCOVER_SCREEN: undefined
  ITS_A_MATCH_SCREEN: undefined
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
