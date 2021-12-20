import { createStackNavigator } from '@react-navigation/stack'
import React from 'react'
import { useUserContext } from '../contexts/user'
import { User } from '../models'
import DiscoverScreen from '../screens/Discover'
import ItsAMatchScreen from '../screens/ItsAMatch'
import OutOfLikesScreen from '../screens/OutOfLikes'
import SignUpModeScreen from '../screens/SignUpMode'
import { palette } from '../theme/palette'
import MessageHeader from './components/MessageHeader'
import { MessagesNavigator } from './Messages.navigator'

export type HomeParamList = {
  DISCOVER_SCREEN: undefined
  ITS_A_MATCH_SCREEN: {
    channel_id: string
    matchedUser: User
    from?: 'DISCOVER_SCREEN'
  }
  MESSAGES_NAVIGATOR: undefined
  OUT_OF_LIKES_SCREEN: undefined
  SIGN_UP_MODE_SCREEN: undefined
}

const Stack = createStackNavigator<HomeParamList>()
export function HomeNavigator() {
  const { outOfLikes } = useUserContext()
  return (
    <Stack.Navigator
      initialRouteName="DISCOVER_SCREEN"
      headerMode="screen"
      screenOptions={{
        cardStyle: {
          backgroundColor: palette.background,
        },
      }}>
      {outOfLikes && (
        <Stack.Screen
          name="OUT_OF_LIKES_SCREEN"
          component={OutOfLikesScreen}
          options={{ headerShown: false }}
        />
      )}
      {!outOfLikes && (
        <>
          <Stack.Screen
            name="SIGN_UP_MODE_SCREEN"
            component={SignUpModeScreen}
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
        </>
      )}
    </Stack.Navigator>
  )
}
