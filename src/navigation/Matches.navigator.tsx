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
    <Stack.Navigator initialRouteName="MATCHES_SCREEN" headerMode="screen">
      <Stack.Screen
        name="MATCHES_SCREEN"
        component={MatchesScreen}
        options={{
          header: () => <TabHeader title="Messages" divider />,
        }}
      />
      <Stack.Screen
        name="MESSAGES_NAVIGATOR"
        component={MessagesNavigator}
        options={{
          header: ({ navigation, scene }) => (
            <MessageHeader
              onBack={navigation.goBack}
              params={scene.route.params}
            />
          ),
        }}
      />
    </Stack.Navigator>
  )
}
