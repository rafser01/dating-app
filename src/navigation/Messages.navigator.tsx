import { createStackNavigator } from '@react-navigation/stack'
import React from 'react'
import MatchesScreen from '../screens/Matches'
import { palette } from '../theme/palette'
import TabHeader from './components/TabHeader'

export type MessagesParamList = {
  MATCHES_SCREEN: undefined
}

const Stack = createStackNavigator<MessagesParamList>()

export function MessagesNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="MATCHES_SCREEN"
      screenOptions={{
        header: () => <TabHeader title="Matches" />,
        cardStyle: {
          backgroundColor: palette.background,
        },
      }}>
      <Stack.Screen name="MATCHES_SCREEN" component={MatchesScreen} />
    </Stack.Navigator>
  )
}
