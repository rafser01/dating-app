import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  NavigationContainer,
  NavigationContainerRef,
  useNavigation,
} from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import { storage } from '../utils/storage'
import * as Linking from 'expo-linking'
import * as Notifications from 'expo-notifications'
import { useDispatch, useSelector } from 'react-redux'
import { useQueryClient } from 'react-query'

import { AuthNavigator } from './Auth.navigator'
import { PrimaryNavigator } from './Primary.navigator'
import { useAuthContext } from '../contexts/auth/auth.context'
import DeleteAccountLandingScreen from '../screens/DeleteAccountLanding'
import { useRouteContext } from '../contexts/route'
import { setLoggedIn, setToken, setUser } from '../store/user'
import { AppDispatch, RootState } from '../store'
import { registerForPushNotificationsAsync } from '../utils/push-notifications'
import {
  getConversationsThunk,
  setChannelIds,
  setLoader,
} from '../store/matches'
import { useSendbirdContext } from '../contexts/senbird'
import { getCounters, getUserInterested } from '../fetchers/users'

export type RootParamList = {
  AUTH_NAVIGATOR: undefined
  PRIMARY_NAVIGATOR: undefined
  DELETE_ACCOUNT_LANDING_SCREEN: undefined
}

// Create stack navigator
const Stack = createStackNavigator<RootParamList>()

const RootStack = () => {
  const [accessToken, setAccessToken] = useState<string | null>(null)
  const { user, setPushToken } = useAuthContext()
  const { setOpenEmailSettings, setOpenLikes } = useRouteContext()
  const { navigate, getState } = useNavigation()
  const dispatch = useDispatch<AppDispatch>()
  const { isLoggedIn } = useSelector((state: RootState) => state.auth)
  const { conversations } = useSelector((state: RootState) => state.matches)
  const notificationListener = useRef<unknown>()
  const responseListener = useRef<unknown>()
  const queryClient = useQueryClient()
  const [notification, setNotification] = useState()

  useEffect(() => {
    prefetch()
  }, [notification])

  const prefetch = async () => {
    dispatch(setLoader(true))
    await queryClient.prefetchQuery(['Counters'], () => getCounters())
    await queryClient.prefetchQuery(['UserInterested'], () =>
      getUserInterested()
    )
    setTimeout(() => {
      dispatch(setLoader(false))
    }, 2000)
  }
  const {
    channels,
    setUser: setContextUser,
    setConversations,
  } = useSendbirdContext()

  useEffect(() => {
    if (channels) {
      const channelIds = Object.keys(channels)
      dispatch(setChannelIds(channelIds))
    }
    if (conversations) {
      setConversations(conversations)
    }
  }, [channels, conversations?.sb_app_id, conversations?.data])

  useEffect(() => {
    if (!isLoggedIn) return
    dispatch(getConversationsThunk())
  }, [isLoggedIn])

  useEffect(() => {
    if (!user) return
    if (user?.profile_completed) {
      dispatch(setLoggedIn(true))
    } else {
      dispatch(setLoggedIn(false))
    }
    dispatch(setUser(user))
    setContextUser(user)
  }, [user])

  useMemo(() => {
    if (user && user?.profile_completed) {
      dispatch(setLoggedIn(true))
    } else {
      dispatch(setLoggedIn(false))
    }
    dispatch(setUser(user))
  }, [user])

  useEffect(() => {
    const init = async () => {
      const token = await registerForPushNotificationsAsync()
      if (token) setPushToken(token)
      // This listener is fired whenever a notification is received while the app is foregrounded
      notificationListener.current =
        Notifications.addNotificationReceivedListener(() => {
          // queryClient.invalidateQueries(['Counters'])
          dispatch(getConversationsThunk())
        })

      // This listener is fired whenever a user taps on or interacts with a notification (works when app is foregrounded, backgrounded, or killed)
      responseListener.current =
        Notifications.addNotificationResponseReceivedListener(
          async (event: Notifications.NotificationResponse) => {
            queryClient.invalidateQueries('Counters')
            setNotification(event?.notification)
            // refetch(['Counters', 'UserInterested']);
            dispatch(getConversationsThunk())
            if (event?.notification?.request?.content?.body) {
              const message: string =
                event?.notification?.request?.content?.body
              switch (true) {
                case message.includes('just liked you'):
                  navigate(
                    'PRIMARY_NAVIGATOR' as never,
                    { screen: 'LIKES_NAVIGATOR' } as never
                  )
                  return
                case message.includes('a new match') ||
                  message.includes('a new message'):
                  // refetch(['Counters']);
                  dispatch(getConversationsThunk())
                  navigate(
                    'PRIMARY_NAVIGATOR' as never,
                    { screen: 'MATCHES_NAVIGATOR' } as never
                  )
                  return
              }
            }
          }
        )
    }

    init()
    return () => {
      Notifications.removeNotificationSubscription(notificationListener.current)
      Notifications.removeNotificationSubscription(responseListener.current)
    }
  }, [])

  // useEffect(()=> {
  //   setTimeout(() => {
  //     refetch(['Counters']);
  //                 dispatch(getConversationsThunk())
  //                 navigate(
  //                   'PRIMARY_NAVIGATOR' as never,
  //                   { screen: 'MATCHES_NAVIGATOR' } as never
  //                 )
  //   }, 5000);
  // }, [])

  // const refetch = (queries: string[]) => {
  //   dispatch(setLoader(true))
  //   queryClient.refetchQueries(queries).then(() => {
  //     setTimeout(() => {
  //       dispatch(setLoader(false))
  //     }, 3000);
  // }).catch( () => dispatch(setLoader(false)))
  // }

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
