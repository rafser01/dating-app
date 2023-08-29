import { createStackNavigator } from '@react-navigation/stack'
import React, { Dispatch, SetStateAction } from 'react'

import DiscoverScreen from '../screens/Discover'
import { palette } from '../theme/palette'
import MessageHeader from './components/MessageHeader'
import { MessagesNavigator } from './Messages.navigator'
import { HomeParamList } from './Navigation.type'
import { AddEmail } from '../screens/SignUpEmail/AddEmail'
import { useSelector } from 'react-redux'
import { RootState } from '../store'

interface Props {
  setShowTab: Dispatch<SetStateAction<boolean>>
}

const Stack = createStackNavigator<HomeParamList>()
export function HomeNavigator({ setShowTab }: Props) {
  const { user, numberOfSessionsOfTheCurrentWeek } = useSelector(
    (state: RootState) => state.auth
  )
  const initialRouteName = user?.email
    ? 'DISCOVER_SCREEN'
    : numberOfSessionsOfTheCurrentWeek == 1
    ? 'ADD_EMAIL'
    : 'DISCOVER_SCREEN'
  return (
    <Stack.Navigator
      initialRouteName={initialRouteName}
      screenOptions={{
        headerMode: 'screen',
        cardStyle: {
          backgroundColor: palette.background,
        },
        transitionSpec: {
          open: { animation: 'timing', config: { duration: 300 } },
          close: { animation: 'timing', config: { duration: 300 } },
        },
      }}>
      <Stack.Screen
        name="DISCOVER_SCREEN"
        children={({ navigation }) => (
          <DiscoverScreen setShowTab={setShowTab} navigation={navigation} />
        )}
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
      <Stack.Screen
        name="ADD_EMAIL"
        options={{
          headerShown: false,
        }}
        component={AddEmail}
        initialParams={{ isProfileCompleted: true }}
      />
    </Stack.Navigator>
  )
}
