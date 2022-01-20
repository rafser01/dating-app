import { createStackNavigator } from '@react-navigation/stack'

import React, { Dispatch, SetStateAction, useEffect } from 'react'
import MatchesScreen from '../screens/Matches'
import TabHeader from './components/TabHeader'
import { MessagesNavigator } from './Messages.navigator'

import MessageHeader from './components/MessageHeader'
import {
  getFocusedRouteNameFromRoute,
  useRoute,
} from '@react-navigation/native'

export type MatchesParamList = {
  MATCHES_SCREEN: undefined
  MESSAGES_NAVIGATOR: undefined
}

const Stack = createStackNavigator<MatchesParamList>()

interface Props {
  setShowTab: Dispatch<SetStateAction<boolean>>
}

export function MatchesNavigator({ setShowTab }: Props) {
  const route = useRoute()
  const newRoute = getFocusedRouteNameFromRoute(route)

  useEffect(() => {
    if (newRoute) {
      // console.log('dknakfldnbmnsjdsjdka: ', newRoute)
      if (newRoute === 'MATCHES_NAVIGATOR') {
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
        component={MatchesScreen}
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
