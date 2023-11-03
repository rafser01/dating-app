import React, { useEffect } from 'react'
import {
  getFocusedRouteNameFromRoute,
  ParamListBase,
  useRoute,
} from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { useRouteContext } from '../contexts/route'
import SettingsScreen from '../screens/Settings'
import SignUpLocationScreen from '../screens/SignUpLocation'
import SurveyScreen from '../screens/Survey'
import { palette } from '../theme/palette'
import TabHeader from './components/TabHeader'
import { SettingsNavigator } from './Settings.navigator'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'

export type UserParamList = {
  SETTINGS_SCREEN: {
    openEmailSettings: boolean | undefined
  }
  SURVEY_SCREEN: undefined
  PROFILE_NAVIGATOR: undefined
  SIGN_UP_LOCATION_SCREEN: undefined
}

const Stack = createStackNavigator<UserParamList>()
type Props = {
  navigation: NativeStackNavigationProp<ParamListBase>
}
export function UserNavigator(props: Props) {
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
      screenOptions={{
        headerMode: 'screen',
        cardStyle: {
          backgroundColor: palette.background,
        },
      }}>
      <Stack.Screen
        name="SETTINGS_SCREEN"
        children={() => (
          <SettingsScreen params={route?.params || {}} {...props} />
        )}
        options={{
          header: () => <TabHeader title="Settings" divider />,
          headerShown: false,
        }}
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
        name="SIGN_UP_LOCATION_SCREEN"
        component={SignUpLocationScreen}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  )
}
