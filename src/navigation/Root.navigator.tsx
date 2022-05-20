import React, { useEffect, useMemo, useState } from 'react'
import {
  NavigationContainer,
  NavigationContainerRef,
  useNavigation,
} from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import { storage } from '../utils/storage'
import * as Linking from 'expo-linking'
import { useDispatch, useSelector } from 'react-redux'
import { AuthNavigator } from './Auth.navigator'
import { PrimaryNavigator } from './Primary.navigator'
import { useAuthContext } from '../contexts/auth/auth.context'
import DeleteAccountLandingScreen from '../screens/DeleteAccountLanding'
import { useRouteContext } from '../contexts/route'
import { setLoggedIn, setToken, setUser } from '../store/user'
import { RootState } from '../store'
export type RootParamList = {
  AUTH_NAVIGATOR: undefined
  PRIMARY_NAVIGATOR: undefined
  DELETE_ACCOUNT_LANDING_SCREEN: undefined
}

// Create stack navigator
const Stack = createStackNavigator<RootParamList>()

const RootStack = () => {
  const [accessToken, setAccessToken] = useState<string | null>(null)
  const { user } = useAuthContext()
  const { setOpenEmailSettings, setOpenLikes } = useRouteContext()
  const { navigate, getState } = useNavigation()
  const dispatch = useDispatch()
  const { isLoggedIn } = useSelector((state: RootState) => state.auth)

  useMemo(() => {
    if (user && user?.profile_completed) {
      dispatch(setLoggedIn(true))
    } else {
      dispatch(setLoggedIn(false))
    }
    dispatch(setUser(user))
  }, [user])
  useEffect(() => {
    const setTokenLocal = async () => {
      const token = await storage.getString('TOKEN')
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      dispatch(setToken(token))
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
      // TODO: we have to refactor this code due to console warning
      Linking.addEventListener('url', handleUrl)
    }
    setTokenLocal()
    init()
    return () => {
      Linking.removeEventListener('url', handleUrl)
    }
  }, [isLoggedIn])

  useMemo(() => {
    if (isLoggedIn) {
      navigate(
        'PRIMARY_NAVIGATOR' as never,
        { screen: 'HOME_NAVIGATOR' } as never
      )
    } else {
      if (getState()) {
        navigate(
          'AUTH_NAVIGATOR' as never,
          { screen: 'LANDING_SCREEN' } as never
        )
      }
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
