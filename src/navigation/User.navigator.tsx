import { createStackNavigator } from '@react-navigation/stack'
import React from 'react'
import SettingsScreen from '../screens/Settings'
import { palette } from '../theme/palette'
import TabHeader from './components/TabHeader'

export type UserParamList = {
  SETTINGS_SCREEN: undefined
}

const Stack = createStackNavigator<UserParamList>()

export function UserNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="SETTINGS_SCREEN"
      screenOptions={{
        header: () => <TabHeader title="Settings" />,
        cardStyle: {
          backgroundColor: palette.background,
        },
      }}>
      <Stack.Screen name="SETTINGS_SCREEN" component={SettingsScreen} />
    </Stack.Navigator>
  )
}
