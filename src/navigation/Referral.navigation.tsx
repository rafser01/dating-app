import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'
import { ReferInro } from '../screens/Referral/ReferIntro/ReferIntro'
import { NotQualifyForRefer } from '../screens/Referral/NotQualifyForRefer/NotQualifyForRefer'
import { Referrer } from '../screens/Referral/Referrer/Referrer'

export type TReferNavigation = {
  ReferIntro: undefined
  Invite: undefined
  NotQualifyForRefer: undefined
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
      <Stack.Screen
        name="NotQualifyForRefer"
        component={NotQualifyForRefer}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Invite"
        component={Referrer}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  )
}
