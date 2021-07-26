import { createStackNavigator } from '@react-navigation/stack'

import React from 'react'
import MatchesScreen from '../screens/Matches'
import { palette } from '../theme/palette'
import TabHeader from './components/TabHeader'
import { MessagesNavigator } from './Messages.navigator'

import MessageHeader from './components/MessageHeader'

export type MatchesParamList = {
  MATCHES_SCREEN: undefined
  MESSAGES_NAVIGATOR: undefined
}

const Stack = createStackNavigator<MatchesParamList>()

export function MatchesNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="MATCHES_SCREEN"
      headerMode="screen"
      screenOptions={{
        header: stack =>
          stack.scene.route.name === 'MATCHES_SCREEN' ? (
            <TabHeader title="Matches" />
          ) : (
            <MessageHeader
              onBack={() => stack.navigation.goBack()}
              params={stack.scene.route.params}
            />
          ),
        cardStyle: {
          backgroundColor: palette.background,
        },
      }}>
      <Stack.Screen name="MATCHES_SCREEN" component={MatchesScreen} />
      <Stack.Screen name="MESSAGES_NAVIGATOR" component={MessagesNavigator} />
    </Stack.Navigator>
  )
}
