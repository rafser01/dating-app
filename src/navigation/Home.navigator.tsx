import { createStackNavigator } from '@react-navigation/stack'
import React, { Dispatch, SetStateAction } from 'react'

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
    channelUrl: string
    conversationUser: TUser
    from?: 'DISCOVER_SCREEN'
  }
  MESSAGES_NAVIGATOR: undefined
  OUT_OF_LIKES_SCREEN: undefined
}

interface Props {
  setShowTab: Dispatch<SetStateAction<boolean>>
}

const Stack = createStackNavigator<HomeParamList>()
export function HomeNavigator({ setShowTab }: Props) {
  return (
    <Stack.Navigator
      initialRouteName="DISCOVER_SCREEN"
      screenOptions={{
        headerMode: 'screen',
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
        children={({ navigation }) => (
          <DiscoverScreen setShowTab={setShowTab} navigation={navigation} />
        )}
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
          header: ({ navigation, route }) => (
            <MessageHeader
              onBack={() => navigation.push('DISCOVER_SCREEN')}
              params={route.params}
            />
          ),
        }}
      />
    </Stack.Navigator>
  )
}
