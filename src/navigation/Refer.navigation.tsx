import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'
import { ReferInro } from '../screens/Refer/ReferIntro/ReferIntro'

export type TReferNavigation = {
  ReferIntro: undefined
  ReferInvite: undefined
  ReferNotQualified: undefined
}

const Stack = createStackNavigator<TReferNavigation>()

export const ReferNavigation = () => {
  return (
    <Stack.Navigator initialRouteName="ReferIntro">
      <Stack.Screen
        name="ReferIntro"
        component={ReferInro}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  )
}
