import {
  getFocusedRouteNameFromRoute,
  useRoute,
} from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import React from 'react'
import { useEffect } from 'react'
import { useRouteContext } from '../contexts/route'
import DeleteAccountLandingScreen from '../screens/DeleteAccountLanding'
import SettingsScreen from '../screens/Settings'
import SignUpLocationScreen from '../screens/SignUpLocation'
import SurveyScreen from '../screens/Survey'
import { palette } from '../theme/palette'
import TabHeader from './components/TabHeader'
import { SettingsNavigator } from './Settings.navigator'

export type UserParamList = {
  SETTINGS_SCREEN: undefined
  SURVEY_SCREEN: undefined
  PROFILE_NAVIGATOR: undefined
  DELETE_ACCOUNT_LANDING_SCREEN: undefined
  SIGN_UP_LOCATION_SCREEN: {
    from: 'auth' | 'settings'
  }
}

const Stack = createStackNavigator<UserParamList>()

export function UserNavigator() {
  const route = useRoute()
  const { setCurrentUserRoute } = useRouteContext()

  useEffect(() => {
    const routeName = getFocusedRouteNameFromRoute(route)
    if (routeName) {
      setCurrentUserRoute(routeName)
    }
  }, [route])

  return (
    <Stack.Navigator
      initialRouteName="SETTINGS_SCREEN"
      headerMode="screen"
      screenOptions={{
        cardStyle: {
          backgroundColor: palette.background,
        },
      }}>
      <Stack.Screen
        name="SETTINGS_SCREEN"
        component={SettingsScreen}
        options={{ header: () => <TabHeader title="Settings" divider /> }}
      />
      <Stack.Screen
        name="PROFILE_NAVIGATOR"
        component={SettingsNavigator}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="SURVEY_SCREEN"
        component={SurveyScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="DELETE_ACCOUNT_LANDING_SCREEN"
        component={DeleteAccountLandingScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="SIGN_UP_LOCATION_SCREEN"
        component={SignUpLocationScreen}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  )
}
