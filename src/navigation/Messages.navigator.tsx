import React, { useEffect } from 'react'
import { useTheme } from 'styled-components'
import { useIsFocused } from '@react-navigation/native'

// import ChatScreen from '../screens/Chat'
import ProfileScreen from '../screens/Profile'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { SCREEN_WIDTH } from '../constants/layout'
import { TConversation } from '../fetchers/conversations.types'
import { useRouteContext } from '../contexts/route'
import MessageList from '../components/MessageList'

export type MessagesParamList = {
  CHATS_SCREEN: {
    conversation: TConversation
  }
  PROFILE_SCREEN: {
    conversation: TConversation
  }
}
const INDICATOR_MARGIN = SCREEN_WIDTH * 0.17
const Tab = createMaterialTopTabNavigator()

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function MessagesNavigator({ route }: any) {
  const theme = useTheme()
  const isFocused = useIsFocused()
  const { setCurrentUserRoute } = useRouteContext()

  useEffect(() => {
    let isMounted = true
    if (isFocused) {
      if (isMounted) setCurrentUserRoute('CHATS_SCREEN')
    } else {
      if (isMounted) setCurrentUserRoute('HOME')
    }
    return () => {
      isMounted = false
    }
  }, [isFocused])

  return (
    <Tab.Navigator
      
      initialRouteName="CHATS_SCREEN"
      screenOptions={{
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.disabled,
        tabBarLabelStyle: {
          fontSize: 16,
          textTransform: 'capitalize',
          fontWeight: 'bold',
          marginBottom: -7.5,
        },
        tabBarIndicatorStyle: {
          backgroundColor: theme.colors.primary,
          left: INDICATOR_MARGIN,
          height: 1.5,
          width: 65,
        },
      }}
      >
      <Tab.Screen
        name="CHATS_SCREEN"
        component={MessageList}
        options={{
          tabBarLabel: 'Chat',
        }}
        initialParams={route.params}
      />
      <Tab.Screen
        name="PROFILE_SCREEN"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
        }}
        initialParams={route.params}
      />
    </Tab.Navigator>
  )
}
