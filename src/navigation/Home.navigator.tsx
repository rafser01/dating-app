import { createStackNavigator } from '@react-navigation/stack'
import React from 'react'

import { TUser } from '../fetchers/users.types'
import DiscoverScreen from '../screens/Discover'
import ItsAMatchScreen from '../screens/ItsAMatch'
import OutOfLikesScreen from '../screens/OutOfLikes'
import { palette } from '../theme/palette'
import MessageHeader from './components/MessageHeader'
import { MessagesNavigator } from './Messages.navigator'

export type HomeParamList = {
  DISCOVER_SCREEN: undefined
  ITS_A_MATCH_SCREEN: {
    channel_id: string
    matchedUser: TUser
    from?: 'DISCOVER_SCREEN'
  }
  MESSAGES_NAVIGATOR: undefined
  OUT_OF_LIKES_SCREEN: undefined
}

const Stack = createStackNavigator<HomeParamList>()
export function HomeNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="DISCOVER_SCREEN"
      headerMode="screen"
      screenOptions={{
        cardStyle: {
          backgroundColor: palette.background,
        },
      }}>
      <Stack.Screen
        name="OUT_OF_LIKES_SCREEN"
        component={OutOfLikesScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="DISCOVER_SCREEN"
        component={DiscoverScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ITS_A_MATCH_SCREEN"
        component={ItsAMatchScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="MESSAGES_NAVIGATOR"
        component={MessagesNavigator}
        options={{
          header: ({ navigation, scene }) => (
            <MessageHeader
              onBack={() => navigation.push('DISCOVER_SCREEN')}
              params={scene.route.params}
            />
          ),
        }}
      />
    </Stack.Navigator>
  )
}
