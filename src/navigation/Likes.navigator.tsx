import { createStackNavigator } from '@react-navigation/stack'
import React, { Dispatch, SetStateAction, useEffect } from 'react'
import LikesScreen from '../screens/Likes'
import LikesProfileScreen from '../screens/LikesProfile/LikesProfile'
import { palette } from '../theme/palette'
import TabHeader from './components/TabHeader'
import ItsAMatchScreen from '../screens/ItsAMatch'
import { TUser } from '../fetchers/users.types'
import OutOfLikesScreen from '../screens/OutOfLikes'
import { MessagesNavigator } from './Messages.navigator'
import MessageHeader from './components/MessageHeader'
import {
  getFocusedRouteNameFromRoute,
  useRoute,
} from '@react-navigation/native'

export type LikesParamList = {
  LIKES_SCREEN: undefined
  LIKES_PROFILE_SCREEN: { user: TUser; avatar: string | false | null }
  ITS_A_MATCH_SCREEN: {
    channelUrl: string
    conversationUser: TUser
    from?: 'LIKES_SCREEN'
  }
  OUT_OF_LIKES_SCREEN: undefined
  MESSAGES_NAVIGATOR: undefined
}

interface Props {
  setShowTab: Dispatch<SetStateAction<boolean>>
}

const Stack = createStackNavigator<LikesParamList>()

export function LikesNavigator({ setShowTab }: Props) {
  const route = useRoute()
  const newRoute = getFocusedRouteNameFromRoute(route)

  useEffect(() => {
    if (newRoute) {
      if (newRoute === 'MESSAGES_NAVIGATOR') {
        setShowTab(false)
      } else {
        setShowTab(true)
        return
      }
    }
  }, [newRoute])

  return (
    <Stack.Navigator
      initialRouteName="LIKES_SCREEN"
      screenOptions={{
        headerMode: 'screen',
        cardStyle: {
          backgroundColor: palette.background,
        },
      }}>
      <Stack.Screen
        name="LIKES_SCREEN"
        component={LikesScreen}
        options={{
          header: () => <TabHeader title="Likes You" />,
        }}
      />
      <Stack.Screen
        name="LIKES_PROFILE_SCREEN"
        component={LikesProfileScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ITS_A_MATCH_SCREEN"
        component={ItsAMatchScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="OUT_OF_LIKES_SCREEN"
        component={OutOfLikesScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="MESSAGES_NAVIGATOR"
        component={MessagesNavigator}
        options={{
          header: ({ navigation, route }) => (
            <MessageHeader
              onBack={() => navigation.navigate('LIKES_SCREEN')}
              params={route.params}
            />
          ),
        }}
      />
    </Stack.Navigator>
  )
}
