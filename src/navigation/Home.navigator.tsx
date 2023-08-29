import { createStackNavigator } from '@react-navigation/stack'
import React, { Dispatch, SetStateAction } from 'react'

import DiscoverScreen from '../screens/Discover'
import { palette } from '../theme/palette'
import MessageHeader from './components/MessageHeader'
import { MessagesNavigator } from './Messages.navigator'
import { HomeParamList } from './Navigation.type'
import SignUpEmailScreen from '../screens/SignUpEmail/SignUpEmail'
import { AddEmail } from '../screens/SignUpEmail/AddEmail'


interface Props {
  setShowTab: Dispatch<SetStateAction<boolean>>
}

const Stack = createStackNavigator<HomeParamList>()
export function HomeNavigator({ setShowTab }: Props) {
  return (
    <Stack.Navigator
      initialRouteName="ADD_EMAIL"
      screenOptions={{
        headerMode: 'screen',
        cardStyle: {
          backgroundColor: palette.background,
        },
      }}>
      <Stack.Screen
        name="DISCOVER_SCREEN"
        children={({ navigation }) => (
          <DiscoverScreen setShowTab={setShowTab} navigation={navigation} />
        )}
        options={{ headerShown: false }}
      />
      {/* 
      TODO: The following lines will be obsolete after April 02 and can be removed
      <Stack.Screen
        name="ITS_A_MATCH_SCREEN"
        component={ItsAMatchScreen}
        options={{ headerShown: false }}
      /> */}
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
        name='ADD_EMAIL'
        options={{
          headerShown: false
        }}
        component={AddEmail}
        initialParams={
          { isProfileCompleted: true}
        }
      />
    </Stack.Navigator>
  )
}
