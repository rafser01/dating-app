import { createStackNavigator } from '@react-navigation/stack'
import React from 'react'
import { User } from '../models'
import DiscoverScreen from '../screens/Discover'
import ItsAMatchScreen from '../screens/ItsAMatch'
import SignUpLocationScreen from '../screens/SignUpLocation'
import { palette } from '../theme/palette'
import MessageHeader from './components/MessageHeader'
import { MessagesNavigator } from './Messages.navigator'

export type HomeParamList = {
  DISCOVER_SCREEN: undefined
  SIGN_UP_LOCATION_SCREEN: undefined
  ITS_A_MATCH_SCREEN: {
    channel_id: string
    matchedUser: User
    from?: 'DISCOVER_SCREEN'
  }
  MESSAGES_NAVIGATOR: undefined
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
      <Stack.Screen
        name="SIGN_UP_LOCATION_SCREEN"
        component={SignUpLocationScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  )
}
