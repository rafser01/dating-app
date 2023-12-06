import React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useTheme } from 'styled-components'

import { SCREEN_WIDTH } from '../constants/layout'
import SettingsEditProfile from '../screens/Settings/components/SettingsEditProfile'
import SettingsProfile from '../screens/Settings/components/SettingsProfile'
import { dynamicSpace } from '../utils/styleUtils'
import { palette } from '../theme'

export type MessagesParamList = {
  EDIT_PROFILE: undefined
  VIEW_PROFILE: undefined
}

const INDICATOR_MARGIN = SCREEN_WIDTH * 0.17
const Tab = createMaterialTopTabNavigator()

export function SettingsNavigator() {
  const theme = useTheme()

  return (
    <Tab.Navigator
      style={{ ...dynamicSpace(10).marginTop }}
      initialRouteName="EDIT_PROFILE"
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
        tabBarStyle: {
          backgroundColor: palette.white,
          marginHorizontal: 10,
        },
      }}>
      <Tab.Screen
        name="EDIT_PROFILE"
        component={SettingsEditProfile}
        options={{
          tabBarLabel: 'Edit',
        }}
      />
      <Tab.Screen
        name="VIEW_PROFILE"
        component={SettingsProfile}
        options={{
          tabBarLabel: 'View',
        }}
      />
    </Tab.Navigator>
  )
}
