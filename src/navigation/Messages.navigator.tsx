import React, { Dispatch, SetStateAction, useEffect } from 'react'
import ChatScreen from '../screens/Chat'
import ProfileScreen from '../screens/Profile'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useTheme } from 'styled-components'
import { SCREEN_WIDTH } from '../constants/layout'
import { useRoute } from '@react-navigation/native'
import { storage } from '../utils/storage'

export type MessagesParamList = {
  CHATS_SCREEN: undefined
  PROFILE_SCREEN: undefined
}

interface Props {
  setChildRouteName: Dispatch<SetStateAction<string>>
}

const INDICATOR_MARGIN = SCREEN_WIDTH * 0.17
const Tab = createMaterialTopTabNavigator()

export function MessagesNavigator({ setChildRouteName }: Props) {
  const theme = useTheme()
  const route = useRoute()

  useEffect(() => {
    const saveRouteToStore = async () => {
      if (route) {
        await storage.setString('current-route', route.name)
        setChildRouteName(route.name)
      }
    }
    saveRouteToStore()
  }, [route])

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
          marginBottom: -7.5,
        },
        indicatorStyle: {
          backgroundColor: theme.colors.primary,
          left: INDICATOR_MARGIN,
          height: 1.5,
          width: 65,
        },
      }}>
      <Tab.Screen
        name="CHATS_SCREEN"
        component={ChatScreen}
        options={{
          tabBarLabel: 'Chat',
        }}
      />
      <Tab.Screen
        name="PROFILE_SCREEN"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
        }}
      />
    </Tab.Navigator>
  )
}
