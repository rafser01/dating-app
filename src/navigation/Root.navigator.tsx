import React, { useEffect, useRef, useState } from 'react'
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
import { setForceSignin, setToken, setUser } from '../store/user'
import { AppDispatch, RootState } from '../store'
import { registerForPushNotificationsAsync } from '../utils/push-notifications'
import {
  getConversationsThunk,
  setChannelIds,
  setLoader,
} from '../store/matches'
import { useSendbirdContext } from '../contexts/senbird'
import { getCounters, getUserInterested } from '../fetchers/users'
import { captureException } from '../utils/sentry'
import { SENTRY_LOG } from '../constants/sentryLog'
import { BACKGROUND_NOTIFICATION_TASK } from '../constants'

export type RootParamList = {
  AUTH_NAVIGATOR: undefined
  PRIMARY_NAVIGATOR: undefined
  DELETE_ACCOUNT_LANDING_SCREEN: undefined
}

// Create stack navigator
const Stack = createStackNavigator<RootParamList>()

const RootStack = () => {
  const [accessToken, setAccessToken] = useState<string | null>(null)
  const { user, setPushToken, isUserDataLoading } = useAuthContext()
  const { setOpenEmailSettings, setOpenLikes } = useRouteContext()
  const { navigate } = useNavigation()
  const dispatch = useDispatch<AppDispatch>()
  const { isLoggedIn, isRefreshTokenLoading, isForceSignIn } = useSelector(
    (state: RootState) => state.auth
  )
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
    await queryClient.invalidateQueries('Counters')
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
    dispatch(setUser(user))
    setContextUser(user)
  }, [user])
  const updateBadge = async () => {
    const countersData = await getCounters()
    if (!countersData) return
    const likes = countersData?.number_likes
    const matches = countersData?.number_matches
    const total = likes + matches
    if (total > 0) {
      Notifications.setBadgeCountAsync(total)
    }
    await queryClient.invalidateQueries('Counters')
    await queryClient.prefetchQuery(['UserInterested'], () =>
      getUserInterested()
    )
  }

  useEffect(() => {
    const init = async () => {
      const token = await registerForPushNotificationsAsync()
      if (token) setPushToken(token)
      // This listener is fired whenever a notification is received while the app is foregrounded
      notificationListener.current =
        Notifications.addNotificationReceivedListener(async () => {
          dispatch(getConversationsThunk())
          await updateBadge()
        })

      // This listener is fired whenever a user taps on or interacts with a notification (works when app is foregrounded, backgrounded, or killed)
      responseListener.current =
        Notifications.addNotificationResponseReceivedListener(
          async (event: Notifications.NotificationResponse) => {
            setNotification(event?.notification as never)
            dispatch(getConversationsThunk())
            await updateBadge()
            try {
              if (event?.notification?.request?.content?.body) {
                const message: string =
                  event?.notification?.request?.content?.body
                switch (true) {
                  case message?.includes('just liked you'):
                    navigate(
                      'PRIMARY_NAVIGATOR' as never,
                      { screen: 'LIKES_NAVIGATOR' } as never
                    )
                    return
                  case message.includes('a new match') ||
                    message?.includes('a new message'):
                    dispatch(getConversationsThunk())
                    navigate(
                      'PRIMARY_NAVIGATOR' as never,
                      { screen: 'MATCHES_NAVIGATOR' } as never
                    )
                    return
                }
              }
            } catch (error: unknown) {
              captureException(
                error ||
                  new Error('addNotificationResponseReceivedListener -> catch'),
                SENTRY_LOG.NOTIFICATION_ERROR,
                ''
              )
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

  useEffect(() => {
    if (isLoggedIn != null && !isUserDataLoading && !isRefreshTokenLoading) {
      if (isLoggedIn) {
        navigate(
          'PRIMARY_NAVIGATOR' as never,
          { screen: 'HOME_NAVIGATOR' } as never
        )
      } else if (isLoggedIn == false) {
        navigate(
          'AUTH_NAVIGATOR' as never,
          { screen: 'LANDING_SCREEN' } as never
        )
      }
    }
  }, [isLoggedIn, isUserDataLoading, isRefreshTokenLoading])
  useEffect(() => {
    if (isForceSignIn) {
      dispatch(setForceSignin(false))
      navigate('AUTH_NAVIGATOR' as never, { screen: 'LANDING_SCREEN' } as never)
    }
  }, [isForceSignIn])

  /**
   * Register background task for PN
   */
  useEffect(() => {
    Notifications.registerTaskAsync(BACKGROUND_NOTIFICATION_TASK)
  }, [])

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
