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
import { StyleSheet } from 'react-native'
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
import { getUserInterested } from '../fetchers/users'
import { captureException } from '../utils/sentry'
import { SENTRY_LOG } from '../constants/sentryLog'
import Splash from '../screens/Splash'
import { LABLES, SPLASH_TIMEOUT } from '../constants/appConstants'
import { theme } from '../theme'

export type RootParamList = {
  AUTH_NAVIGATOR: undefined
  PRIMARY_NAVIGATOR: undefined
  DELETE_ACCOUNT_LANDING_SCREEN: undefined
  Splash: undefined
}

// Create stack navigator
const Stack = createStackNavigator<RootParamList>()

const RootStack = () => {
  // const [accessToken, setAccessToken] = useState<string | null>(null)
  const { user, setPushToken, isUserDataLoading } = useAuthContext()
  const { setOpenEmailSettings, setOpenLikes } = useRouteContext()
  const { navigate } = useNavigation()
  const dispatch = useDispatch<AppDispatch>()
  const {
    isLoggedIn,
    isRefreshTokenLoading,
    isForceSignIn,
    user: reduxUser,
    token,
  } = useSelector((state: RootState) => state.auth)
  const { conversations } = useSelector((state: RootState) => state.matches)
  const notificationListener = useRef<unknown>()
  const responseListener = useRef<unknown>()
  const queryClient = useQueryClient()
  const [notification, setNotification] = useState()
  const [isSplashLoading, setIsSplashLoading] = useState(true)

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
    setUser: setContextUser, // TODO: ALI-> If we move the user state to redux for good then we dont even need this.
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
    // TODO : This needs to be moved into PrimaryNavigator since it will be only access if user token exists
    if (!isLoggedIn) return
    dispatch(getConversationsThunk())
  }, [isLoggedIn])

  useEffect(() => {
    // TODO: We are taking user from AuthContext and moving it to Redux store
    // This should be improved and moved to Redux store for good.
    if (!user) return
    dispatch(setUser(user))
    setContextUser(user)
  }, [user])

  // TODO:(ALI) Need to test addNotificationResponseReceivedListener works or not after navigation refactor. Maybe needs move listener inside Primary Nav
  useEffect(() => {
    const init = async () => {
      const token = await registerForPushNotificationsAsync()
      if (token) setPushToken(token)
      // This listener is fired whenever a notification is received while the app is foregrounded
      notificationListener.current =
        Notifications.addNotificationReceivedListener(() => {
          dispatch(getConversationsThunk())
        })

      // This listener is fired whenever a user taps on or interacts with a notification (works when app is foregrounded, backgrounded, or killed)
      responseListener.current =
        Notifications.addNotificationResponseReceivedListener(
          async (event: Notifications.NotificationResponse) => {
            setNotification(event?.notification as never)
            dispatch(getConversationsThunk())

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
    //const setTokenLocal = async () => {
    // TODO:(ALI) Why are we doing this here ? It is already done in splash
    // const token = await storage.getString('TOKEN')
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    // dispatch(setToken(token))
    // setAccessToken(token)
    // }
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
    //setTokenLocal()
    init()
    return () => {
      Linking.removeEventListener('url', handleUrl)
    }
  }, [isLoggedIn])

  useEffect(() => {
    const unsubscribe = setTimeout(async () => {
      setIsSplashLoading(false)
    }, SPLASH_TIMEOUT)

    return () => {
      unsubscribe && clearTimeout(unsubscribe)
    }
  }, [])

  // TODO: ALI -> 1.Check if access token exists
  // 2. Check if user object exists , if it does then check pending_signup_step and determine based on that logged in or not
  // 3. Base the whole logic on user ,user pending signup step and access token
  // const { user } = useSelector((state: RootState) => state.auth)

  const shouldUserLoggin =
    token &&
    reduxUser &&
    reduxUser.pending_signup_step === LABLES.SIGN_UP_WELCOME_SCREEN
  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{
        gestureEnabled: true,
        cardStyle: styles.cardStyle,
        headerShown: false,
      }}>
      {isSplashLoading && <Stack.Screen name="Splash" component={Splash} />}

      {!shouldUserLoggin && !isSplashLoading ? (
        <Stack.Screen name="AUTH_NAVIGATOR" component={AuthNavigator} />
      ) : (
        !isSplashLoading && (
          <>
            <Stack.Screen
              name="PRIMARY_NAVIGATOR"
              component={PrimaryNavigator}
            />
            <Stack.Screen
              name="DELETE_ACCOUNT_LANDING_SCREEN"
              component={DeleteAccountLandingScreen}
            />
          </>
        )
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

const styles = StyleSheet.create({
  cardStyle: {
    backgroundColor: theme.colors.white,
  },
})
