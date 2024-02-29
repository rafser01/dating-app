import React, { useEffect, useState } from 'react'
import {
  CommonActions,
  NavigationContainer,
  useNavigation,
  useNavigationState,
} from '@react-navigation/native'
import {
  CardStyleInterpolators,
  createStackNavigator,
} from '@react-navigation/stack'
import * as Notifications from 'expo-notifications'
import { useSelector } from 'react-redux'

import { StyleSheet } from 'react-native'
import { AuthNavigator } from './Auth.navigator'
import { PrimaryNavigator } from './Primary.navigator'
import DeleteAccountLandingScreen from '../screens/DeleteAccountLanding'
import {
  AppDispatch,
  RootState,
  updateNumberOfSessionsOnCurrentWeek,
} from '../store'
import { useSendbirdContext } from '../contexts/senbird'
import Splash from '../screens/Splash'
import { palette } from '../theme'
import { BACKGROUND_NOTIFICATION_TASK } from '../constants'
import { sendbird } from '../../AppWrapper'
import { linkingConfig, navigationRef } from './utils/Linking.navigation'

import { handleDeepLinkAction } from '../service/DeepLink.service'
import { useInitApp } from '../hooks/use-init-app/use-init-app'
import { ForceUpdate } from './components/ForceUpdate/ForceUpdate.component'

import { ReferNavigation } from './Referral.navigation'
import { DefaultScreen } from '../screens/DefaultScreen'
import { getInitialAttributeFromBranch } from '../utils/branch-sdk'
import { PENDING_STEP } from '../fetchers/users.types'
import { useDispatch } from 'react-redux'
import SubscriptionScreen from '../screens/SubscriptionScreen/SubscriptionScreen'
import { LoaderScreen } from './components/init/LoaderScreen'
import { EditProfile } from '../screens/Settings/EditProfile'
import { SubscriptionPrompt } from '../screens/SubscriptionPrompt/SubscriptionPrompt.screen'

export type RootParamList = {
  AUTH_NAVIGATOR: { screen: PENDING_STEP }
  PRIMARY_NAVIGATOR: undefined
  DELETE_ACCOUNT_LANDING_SCREEN: undefined
  Splash: undefined
  REFER: undefined
  DEFAULT_SCREEN: undefined
  SUBSCRIPTION_SCREEN: undefined
}

const Stack = createStackNavigator<RootParamList>()
type Props = {
  isReady: boolean
}

const RootStack = ({ isReady }: Props) => {
  const navigation = useNavigation()
  const dispatch = useDispatch<AppDispatch>()
  const { user: authUser, token } = useSelector(
    (state: RootState) => state.auth
  )
  const routes = useNavigationState((state) => state?.routes)
  const {
    setUser: setContextUser, // TODO: ALI-> If we move the user state to redux for good then we dont even need this.
  } = useSendbirdContext()

  useEffect(() => {
    if (!authUser) return
    setContextUser(authUser)
  }, [authUser])
  /**
   * Register background task for PN
   */
  useEffect(() => {
    Notifications.registerTaskAsync(BACKGROUND_NOTIFICATION_TASK)
  }, [])

  useEffect(() => {
    if (token && authUser?.profile_completed && isReady) {
      dispatch(updateNumberOfSessionsOnCurrentWeek())
      const resetAction = CommonActions.reset({
        index: 0,
        routes: [{ name: 'PRIMARY_NAVIGATOR' }],
      })
      navigation.dispatch(resetAction)
    }
  }, [authUser?.profile_completed, isReady])

  useEffect(() => {
    if (!token && isReady) {
      const existingAuthRoutes =
        routes && routes?.filter((item) => item.name == 'AUTH_NAVIGATOR')
      if (existingAuthRoutes && existingAuthRoutes.length > 0) {
        return
      }
      const resetAction = CommonActions.reset({
        index: 0,
        routes: [{ name: 'AUTH_NAVIGATOR' }],
      })
      navigation.dispatch(resetAction)
    } else if (authUser && !authUser?.profile_completed) {
      const resetAction = CommonActions.reset({
        index: 0,
        routes: [{ name: 'AUTH_NAVIGATOR' }],
      })
      navigation.dispatch(resetAction)
    }
  }, [token ? true : false, isReady])

  useEffect(() => {
    if (!isReady) {
      const existingSplashRoutes =
        routes && routes?.filter((item) => item.name == 'Splash')
      if (existingSplashRoutes && existingSplashRoutes.length > 0) {
        return
      }
      const resetAction = CommonActions.reset({
        index: 0,
        routes: [{ name: 'Splash' }],
      })
      navigation.dispatch(resetAction)
    }
  }, [isReady])

  return (
    <Stack.Navigator
      initialRouteName="DEFAULT_SCREEN"
      screenOptions={{
        gestureEnabled: true,
        cardStyle: styles.cardStyle,
        headerShown: false,
        cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS,
      }}>
      {
        <>
          <Stack.Screen name="DEFAULT_SCREEN" component={DefaultScreen} />
          <Stack.Screen name="Splash" component={Splash} />
          <Stack.Screen name="AUTH_NAVIGATOR" component={AuthNavigator} />
          <Stack.Screen name="PRIMARY_NAVIGATOR" component={PrimaryNavigator} />
          <Stack.Screen
            name="DELETE_ACCOUNT_LANDING_SCREEN"
            component={DeleteAccountLandingScreen}
          />
          <Stack.Screen name="REFER" component={ReferNavigation} />
          <Stack.Screen
            name="SUBSCRIPTION_SCREEN"
            component={SubscriptionScreen}
            options={{ animation: 'slide_from_bottom' }}
          />
          <Stack.Screen
            name="INITIAL_LOADER"
            component={LoaderScreen}
            options={{ animation: 'slide_from_bottom' }}
          />
          <Stack.Screen
            name="SETTINGS_EDIT_PROFILE"
            component={EditProfile}
            options={{ animation: 'slide_from_bottom' }}
          />
          <Stack.Screen
            name="SUBSCRIPTION_PROMPT_SCREEN"
            component={SubscriptionPrompt}
            options={{ animation: 'slide_from_bottom' }}
          />
        </>
      }
    </Stack.Navigator>
  )
}

export const RootNavigator = () => {
  const { conversations } = useSelector((state: RootState) => state.matches)
  const { user } = useSelector((state: RootState) => state.auth)
  const [isReady, setReady] = useState<boolean>(false)
  const { initSendBird } = useSendbirdContext()
  const { isLowerThanMinimumVersion, setIsLowerThanMinimumVersion } =
    useInitApp()
  const [isForceUpdateVisible, setForceUpdateVisible] = useState<boolean>(false)
  const [hasPendingDeepLinkAction, setPendingDeeplinkAction] =
    useState<boolean>(false)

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
    if (isLowerThanMinimumVersion && !isForceUpdateVisible) {
      setForceUpdateVisible(true)
    } else if (!isLowerThanMinimumVersion && isForceUpdateVisible) {
      setTimeout(() => {
        setIsLowerThanMinimumVersion(false)
      }, 1000)
    }
  }, [isLowerThanMinimumVersion])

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

  const handleAction = async (type: 'deepLink' | 'notification') => {
    if (type == 'deepLink') {
      await handleDeepLinkAction({})
    }
  }

  return (
    <NavigationContainer
      onReady={async () => {
        if (user && Object.keys(user).length) {
          setReady(true)
          return
        }
        await getInitialAttributeFromBranch()
        // TODO: Due to branch referral link delay appear, set 6 seconds static delay
        setTimeout(() => {
          setReady(true)
        }, 3000)
      }}
      linking={linkingConfig({
        setPendingNotification,
        handleAction,
        setPendingDeeplinkAction,
      })}
      ref={navigationRef}>
      <RootStack isReady={isReady} />
      {isLowerThanMinimumVersion ? (
        <ForceUpdate
          setIsLowerThanMinimumVersion={setForceUpdateVisible}
          isVisible={isForceUpdateVisible}
        />
      ) : null}
    </NavigationContainer>
  )
}

RootNavigator.displayName = 'RootNavigator'

const styles = StyleSheet.create({
  cardStyle: {
    backgroundColor: palette.white,
  },
})
