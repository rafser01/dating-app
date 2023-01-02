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
import { useSelector } from 'react-redux'
import { RootState } from '../store'

export type MatchesParamList = {
  MATCHES_SCREEN: undefined
  MESSAGES_NAVIGATOR: undefined
}

const Stack = createStackNavigator<MatchesParamList>()
interface Props {
  setShowTab: Dispatch<SetStateAction<boolean>>
}

export function MatchesNavigator({ setShowTab }: Props) {
  const { matchesNavigationDefaultRootName } = useSelector(
    (state: RootState) => state.navigationStore
  )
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
    <Stack.Navigator
      initialRouteName={matchesNavigationDefaultRootName || 'MATCHES_SCREEN'}
      screenOptions={{
        headerMode: 'screen',
      }}>
      <Stack.Screen
        name="MATCHES_SCREEN"
        children={(props) => <MatchesScreen {...props} />}
        options={{
          header: () => <TabHeader title="Matches" divider />,
        }}
      />
      <Stack.Screen
        name="MESSAGES_NAVIGATOR"
        component={MessagesNavigator}
        options={{
          header: ({ navigation, route }) => (
            <MessageHeader onBack={navigation.goBack} params={route.params} />
          ),
        }}
      />
    </Stack.Navigator>
  )
}
