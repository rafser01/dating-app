import React from 'react'
import ChatScreen from '../screens/Chat'
import ProfileScreen from '../screens/Profile'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useTheme } from 'styled-components'
import { SCREEN_WIDTH } from '../constants/layout'

export type MessagesParamList = {
  CHATS_SCREEN: undefined
  PROFILE_SCREEN: undefined
}

const INDICATOR_MARGIN = SCREEN_WIDTH * 0.17
const Tab = createMaterialTopTabNavigator()

export function MessagesNavigator() {
  const theme = useTheme()
  return (
    <Tab.Navigator
      initialRouteName="CHATS_SCREEN"
      tabBarOptions={{
        activeTintColor: theme.colors.primary,
        inactiveTintColor: theme.colors.disabled,
        labelStyle: {
          fontSize: 16,
          textTransform: 'capitalize',
          fontWeight: 'bold',
          marginBottom: -12,
        },
        indicatorStyle: {
          backgroundColor: theme.colors.primary,
          width: 65,
          height: 1.5,
          left: INDICATOR_MARGIN,
        },
      }}>
      <Tab.Screen
        name="CHATS_SCREEN"
        component={ChatScreen}
        options={{ tabBarLabel: 'Chat' }}
      />
      <Tab.Screen
        name="PROFILE_SCREEN"
        component={ProfileScreen}
        options={{ tabBarLabel: 'Profile' }}
      />
    </Tab.Navigator>
  )
}
