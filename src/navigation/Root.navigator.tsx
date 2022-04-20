import React, { useEffect } from 'react'
import {
  NavigationContainer,
  NavigationContainerRef,
} from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import * as Linking from 'expo-linking'

import { AuthNavigator } from './Auth.navigator'
import { PrimaryNavigator } from './Primary.navigator'
import { useAuthContext } from '../contexts/auth/auth.context'
import DeleteAccountLandingScreen from '../screens/DeleteAccountLanding'
import { useRouteContext } from '../contexts/route'

export type RootParamList = {
  AUTH_NAVIGATOR: undefined
  PRIMARY_NAVIGATOR: undefined
  DELETE_ACCOUNT_LANDING_SCREEN: undefined
}

// Create stack navigator
const Stack = createStackNavigator<RootParamList>()

const RootStack = () => {
  const { isLoggedIn } = useAuthContext()
  const { setOpenEmailSettings } = useRouteContext()

  useEffect(() => {
    const handleUrl = async () => {
      const url = await Linking.getInitialURL()
      if (url?.endsWith('/email/unsubscribe')) {
        setOpenEmailSettings(true)
      }
    }
    const init = async () => {
      await handleUrl()
      Linking.addEventListener('url', handleUrl)
    }
    init()
    return () => {
      Linking.removeEventListener('url', handleUrl)
    }
  }, [isLoggedIn])

  return (
    <Stack.Navigator
      initialRouteName="AUTH_NAVIGATOR"
      screenOptions={{
        gestureEnabled: true,
        cardStyle: {
          backgroundColor: 'white',
        },
      }}>
      {!isLoggedIn ? (
        <Stack.Screen
          name="AUTH_NAVIGATOR"
          component={AuthNavigator}
          options={{
            headerShown: false,
            animationTypeForReplace: isLoggedIn ? 'push' : 'pop',
          }}
        />
      ) : (
        <>
          <Stack.Screen
            name="PRIMARY_NAVIGATOR"
            component={PrimaryNavigator}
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
        </>
      )}
    </Stack.Navigator>
  )
}

export const RootNavigator = React.forwardRef<
  NavigationContainerRef,
  Partial<React.ComponentProps<typeof NavigationContainer>>
>((props, ref) => {
  return (
    <NavigationContainer {...props} ref={ref}>
      <RootStack />
    </NavigationContainer>
  )
})

RootNavigator.displayName = 'RootNavigator'
