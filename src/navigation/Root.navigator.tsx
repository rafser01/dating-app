import React, { useEffect, useMemo, useState } from 'react'
import {
  NavigationContainer,
  NavigationContainerRef,
  useNavigation,
} from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import { storage } from '../utils/storage'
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
  const [accessToken, setAccessToken] = useState<string | null>(null)
  const { isLoggedIn } = useAuthContext()
  const { setOpenEmailSettings, setOpenLikes } = useRouteContext()
  const { navigate } = useNavigation()
  useEffect(() => {
    const setToken = async () => {
      const token = await storage.getString('TOKEN')
      setAccessToken(token)
    }
    const handleUrl = async () => {
      const url = await Linking.getInitialURL()
      if (url?.includes('/email/unsubscribe')) {
        setOpenEmailSettings(true)
      }
      if (url?.includes('/open/likes')) {
        setOpenLikes(true)
      }
    }
    const init = async () => {
      await handleUrl()
      Linking.addEventListener('url', handleUrl)
    }
    setToken()
    init()
    return () => {
      Linking.removeEventListener('url', handleUrl)
    }
  }, [isLoggedIn])

  useMemo(() => {
    if (accessToken) {
      navigate(
        'PRIMARY_NAVIGATOR' as never,
        { screen: 'HOME_NAVIGATOR' } as never
      )
    }
  }, [accessToken])
  return (
    <Stack.Navigator
      initialRouteName="AUTH_NAVIGATOR"
      screenOptions={{
        gestureEnabled: true,
        cardStyle: {
          backgroundColor: 'white',
        },
      }}>
      <Stack.Screen
        name="AUTH_NAVIGATOR"
        component={AuthNavigator}
        options={{
          headerShown: false,
          animationTypeForReplace: accessToken ? 'push' : 'pop',
        }}
      />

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
