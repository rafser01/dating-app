import React, { Dispatch, SetStateAction, useEffect } from 'react'
import { createStackNavigator } from '@react-navigation/stack'
import {
  getFocusedRouteNameFromRoute,
  useRoute,
} from '@react-navigation/native'

import MatchesScreen from '../screens/Matches'
import TabHeader from './components/TabHeader'
import { MessagesNavigator } from './Messages.navigator'
import MessageHeader from './components/MessageHeader'

export type MatchesParamList = {
  MATCHES_SCREEN: undefined
  MESSAGES_NAVIGATOR: undefined
}

const Stack = createStackNavigator<MatchesParamList>()

interface isNewMsg {
  lastMessageID: string
  channel_url: string
}
interface Props {
  setShowTab: Dispatch<SetStateAction<boolean>>
  setLastUnreadMessages: Dispatch<SetStateAction<isNewMsg[]>>
}

export function MatchesNavigator({ setShowTab, setLastUnreadMessages }: Props) {
  const route = useRoute()
  const newRoute = getFocusedRouteNameFromRoute(route)

  useEffect(() => {
    if (newRoute) {
      if (newRoute === 'MATCHES_SCREEN') {
        setShowTab(true)
      } else if (newRoute === 'MESSAGES_NAVIGATOR') {
        setShowTab(false)
      } else {
        setShowTab(true)
        return
      }
    }
  }, [newRoute])

  return (
    <Stack.Navigator initialRouteName="MATCHES_SCREEN" headerMode="screen">
      <Stack.Screen
        name="MATCHES_SCREEN"
        // component={MatchesScreen}
        children={(props) => (
          <MatchesScreen
            setLastUnreadMessages={setLastUnreadMessages}
            {...props}
          />
        )}
        options={{
          header: () => <TabHeader title="Matches" divider />,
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
