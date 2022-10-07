import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'

export type TReferNavigation = {
  ReferIntro: undefined
  ReferInvite: undefined
  ReferNotQualified: undefined
}

const Stack = createStackNavigator<TReferNavigation>()

export const ReferNavigation = () => {
  return (
    <Stack.Navigator>
      {/* <Stack.Screen name='ReferIntro' component={} options={{headerShown: false}} /> */}
    </Stack.Navigator>
  )
}
