import { createStackNavigator } from '@react-navigation/stack'

import React, { Dispatch, SetStateAction } from 'react'
import MatchesScreen from '../screens/Matches'
import TabHeader from './components/TabHeader'
import { MessagesNavigator } from './Messages.navigator'

import MessageHeader from './components/MessageHeader'

export type MatchesParamList = {
  MATCHES_SCREEN: undefined
  MESSAGES_NAVIGATOR: undefined
}

const Stack = createStackNavigator<MatchesParamList>()

interface Props {
  setChildRouteName: Dispatch<SetStateAction<string>>
}

export function MatchesNavigator({ setChildRouteName }: Props) {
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
        // component={MessagesNavigator}
        children={() => (
          <MessagesNavigator setChildRouteName={setChildRouteName} />
        )}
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
