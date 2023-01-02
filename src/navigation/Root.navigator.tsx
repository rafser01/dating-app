import React, { useEffect, useRef, useState } from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import * as Notifications from 'expo-notifications'
import { useDispatch, useSelector } from 'react-redux'
import { useQueryClient } from 'react-query'
import { StyleSheet } from 'react-native'
import { AuthNavigator } from './Auth.navigator'
import { PrimaryNavigator } from './Primary.navigator'
import { useAuthContext } from '../contexts/auth/auth.context'
import DeleteAccountLandingScreen from '../screens/DeleteAccountLanding'
import { AppDispatch, RootState } from '../store'
import { getConversationsThunk } from '../store/matches'
import { useSendbirdContext } from '../contexts/senbird'
import Splash from '../screens/Splash'
import { theme } from '../theme'
import { BACKGROUND_NOTIFICATION_TASK } from '../constants'
import useNotificationBadge from '../hooks/use-notification-badge'
import { ActionType, responseHandler } from '../service'
import { sendbird } from '../../AppWrapper'
import { linkingConfig, navigationRef } from './utils/Linking.navigation'
import { NotificationResponse } from 'expo-notifications'
import { handleDeepLinkAction } from '../service/DeepLink.service'
import { useInitApp } from '../hooks/use-init-app/use-init-app'
import { ForceUpdate } from './components/ForceUpdate/ForceUpdate.component'

import { ReferNavigation } from './Refer.navigation'
import { NotificationType } from '../types'

export type RootParamList = {
  AUTH_NAVIGATOR: undefined
  PRIMARY_NAVIGATOR: undefined
  DELETE_ACCOUNT_LANDING_SCREEN: undefined
  Splash: undefined
  REFER: undefined
}

const Stack = createStackNavigator<RootParamList>()
type Props = {
  isReady: boolean
}

const RootStack = ({ isReady }: Props) => {
  const { user } = useAuthContext()
  const { updateBadge } = useNotificationBadge()
  const dispatch = useDispatch<AppDispatch>()
  const { user: reduxUser, token } = useSelector(
    (state: RootState) => state.auth
  )

  const notificationListener = useRef<unknown>()
  const queryClient = useQueryClient()

  const {
    setUser: setContextUser, // TODO: ALI-> If we move the user state to redux for good then we dont even need this.
  } = useSendbirdContext()

  useEffect(() => {
    if (!user) return
    setContextUser(user)
  }, [user])

  useEffect(() => {
    const init = async () => {
      notificationListener.current =
        Notifications.addNotificationReceivedListener(async (response) => {
          if (
            response?.request?.trigger?.payload?.type &&
            response?.request?.trigger?.payload?.type ==
              NotificationType.NEW_MESSAGE
          ) {
            dispatch(getConversationsThunk())
            await updateBadge(queryClient)
          }
        })
    }

    init()
    return () => {
      Notifications.removeNotificationSubscription(notificationListener.current)
    }
  }, [])

  /**
   * Register background task for PN
   */
  useEffect(() => {
    Notifications.registerTaskAsync(BACKGROUND_NOTIFICATION_TASK)
  }, [])

  // 1.Check if access token exists
  // 2. Check if user object exists , if it does then check profile_completed and determine based on that logged in or not
  // 3. Base the whole logic on user ,user profile_completed and access token
  const shouldUserLogin = token && reduxUser && reduxUser?.profile_completed

  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{
        gestureEnabled: true,
        cardStyle: styles.cardStyle,
        headerShown: false,
      }}>
      {!isReady ? (
        <Stack.Screen name="Splash" component={Splash} />
      ) : !shouldUserLogin ? (
        <Stack.Screen name="AUTH_NAVIGATOR" component={AuthNavigator} />
      ) : (
        <>
          <Stack.Screen name="PRIMARY_NAVIGATOR" component={PrimaryNavigator} />
          <Stack.Screen
            name="DELETE_ACCOUNT_LANDING_SCREEN"
            component={DeleteAccountLandingScreen}
          />
          <Stack.Screen name="REFER" component={ReferNavigation} />
        </>
      )}
    </Stack.Navigator>
  )
}

export const RootNavigator = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { conversations } = useSelector((state: RootState) => state.matches)
  const { updateBadge } = useNotificationBadge()
  const [isReady, setReady] = useState<boolean>(false)
  const { initSendBird } = useSendbirdContext()
  const { isLowerThanMinimumVersion } = useInitApp()

  const [hasPendingDeepLinkAction, setPendingDeeplinkAction] =
    useState<boolean>(false)

  const queryClient = useQueryClient()
  const [hasPendingNotification, setPendingNotification] =
    useState<boolean>(false)

  useEffect(() => {
    if (conversations?.sb_user_access_token && !sendbird.currentUser) {
      const initialize = async () => {
        return await initSendBird()
      }
      initialize()
    }
  }, [conversations?.sb_user_access_token])

  useEffect(() => {
    if (isReady) {
      if (hasPendingNotification) {
        setPendingNotification(false)
        handleAction('notification')
      } else if (hasPendingDeepLinkAction) {
        setPendingDeeplinkAction(false)
        handleAction('deepLink')
      }
    }
  }, [isReady, hasPendingNotification])

  const handleAction = async (type: ActionType) => {
    if (type == 'notification') {
      const event =
        (await Notifications.getLastNotificationResponseAsync()) as NotificationResponse
      await responseHandler({
        event,
        dispatch,
        initSendBird,
        queryClient,
        updateBadge,
      })
    } else if (type == 'deepLink') {
      await handleDeepLinkAction({ initSendBird })
    }
  }

  return (
    <NavigationContainer
      onReady={() => setReady(true)}
      linking={linkingConfig({
        setPendingNotification,
        handleAction,
        setPendingDeeplinkAction,
        initSendBird,
      })}
      ref={navigationRef}>
      <RootStack isReady={isReady} />
      <ForceUpdate isVisible={isLowerThanMinimumVersion} />
    </NavigationContainer>
  )
}

RootNavigator.displayName = 'RootNavigator'

const styles = StyleSheet.create({
  cardStyle: {
    backgroundColor: theme.colors.white,
  },
})
