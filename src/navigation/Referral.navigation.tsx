import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'
import { ReferInro } from '../screens/Referral/ReferIntro/ReferIntro'
import { NotQualifyForRefer } from '../screens/Referral/NotQualifyForRefer/NotQualifyForRefer'
import { Referrer } from '../screens/Referral/Referrer/Referrer'
import { ShareWithFriends } from '../screens/Referral/ReferIntro/ShareWithFriends'
import { SCREEN_HEIGHT } from '../constants'
import { Expire30DayTrial } from '../screens/Referral/Expire30DayTrial'
import { ReferralResponse } from '../screens/Referral/ReferralResponse'

export type TReferNavigation = {
  ReferIntro: undefined
  Invite: undefined
  NotQualifyForRefer: undefined
  Expire30DayTrial: undefined
  REFERRAL_SHARE_TO_FRIENDS: undefined
  REFERRAL_RESPONSE: {
    type: 'success' | 'fail'
  }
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
      <Stack.Screen
        name="Expire30DayTrial"
        children={({ navigation }) => (
          <Expire30DayTrial navigation={navigation} />
        )}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="REFERRAL_SHARE_TO_FRIENDS"
        options={{
          headerShown: false,
          cardStyleInterpolator: ({ current }) => ({
            cardStyle: {
              transform: [
                {
                  translateY: current.progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [SCREEN_HEIGHT, 0],
                    extrapolate: 'clamp',
                  }),
                },
              ],
            },
            overlayStyle: {
              opacity: current.progress.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 0.3],
                extrapolate: 'clamp',
              }),
            },
          }),
          transitionSpec: {
            open: { animation: 'timing', config: { duration: 500 } },
            close: { animation: 'timing', config: { duration: 500 } },
          },
        }}
        children={({ navigation }) => (
          <ShareWithFriends navigation={navigation} />
        )}
      />
      <Stack.Screen
        name="REFERRAL_RESPONSE"
        options={{
          headerShown: false,
          cardStyleInterpolator: ({ current }) => ({
            cardStyle: {
              transform: [
                {
                  translateY: current.progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [SCREEN_HEIGHT, 0],
                    extrapolate: 'clamp',
                  }),
                },
              ],
            },
            overlayStyle: {
              opacity: current.progress.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 0.3],
                extrapolate: 'clamp',
              }),
            },
          }),
          transitionSpec: {
            open: { animation: 'timing', config: { duration: 500 } },
            close: { animation: 'timing', config: { duration: 500 } },
          },
        }}
        initialParams={{
          type: 'success',
        }}
        children={({ navigation }) => (
          <ReferralResponse navigation={navigation} />
        )}
      />
    </Stack.Navigator>
  )
}
