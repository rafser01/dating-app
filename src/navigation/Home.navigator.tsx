import { createStackNavigator } from '@react-navigation/stack'
import React, { Dispatch, SetStateAction } from 'react'

import DiscoverScreen from '../screens/Discover'
import { palette } from '../theme/palette'
import MessageHeader from './components/MessageHeader'
import { MessagesNavigator } from './Messages.navigator'
import { HomeParamList } from './Navigation.type'
import { AddEmail } from '../screens/SignUpEmail/AddEmail'
import { useSelector } from 'react-redux'
import { RootState } from '../store'
import { isIOS } from '../utils/helper'
import { SCREEN_HEIGHT } from '../constants'
import { ShareWithFriends } from '../screens/Referral/ReferIntro/ShareWithFriends'

interface Props {
  setShowTab: Dispatch<SetStateAction<boolean>>
}

const Stack = createStackNavigator<HomeParamList>()
export function HomeNavigator({ setShowTab }: Props) {
  const { user, numberOfSessionsOfTheCurrentWeek } = useSelector(
    (state: RootState) => state.auth
  )
  const initialRouteName = user?.email
    ? 'DISCOVER_SCREEN'
    : numberOfSessionsOfTheCurrentWeek == 1
    ? 'ADD_EMAIL'
    : 'DISCOVER_SCREEN'
  return (
    <Stack.Navigator
      initialRouteName={initialRouteName}
      screenOptions={{
        headerMode: 'screen',
        cardStyle: {
          backgroundColor: palette.background,
        },
        transitionSpec: {
          open: { animation: 'timing', config: { duration: 300 } },
          close: { animation: 'timing', config: { duration: 300 } },
        },
      }}>
      <Stack.Screen
        name="DISCOVER_SCREEN"
        children={({ navigation }) => (
          <DiscoverScreen setShowTab={setShowTab} navigation={navigation} />
        )}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="MESSAGES_NAVIGATOR"
        component={MessagesNavigator}
        options={{
          header: ({ navigation, route }) => (
            <MessageHeader
              onBack={() => navigation.push('DISCOVER_SCREEN')}
              params={route.params}
            />
          ),
        }}
      />
      <Stack.Screen
        name="ADD_EMAIL"
        options={{
          headerShown: false,
        }}
        children={({ navigation }) => (
          <AddEmail setShowTab={setShowTab} navigation={navigation} />
        )}
        initialParams={{ isProfileCompleted: true }}
        listeners={{
          focus: () => {
            if (!isIOS()) {
              setShowTab(false)
            }
          },
        }}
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
                outputRange: [0, 0.1],
                extrapolate: 'clamp',
              }),
            },
          }),
          transitionSpec: {
            open: {animation: 'timing', config: {duration: 500}},
            close: {animation: 'timing', config: {duration: 500}}
          }
        }}
        children={({ navigation }) => (
          <ShareWithFriends setShowTab={setShowTab} navigation={navigation} />
        )}
        listeners={{
          focus: () => {
            if (!isIOS()) {
              setShowTab(false)
            }
          },
        }}
      />
    </Stack.Navigator>
  )
}
