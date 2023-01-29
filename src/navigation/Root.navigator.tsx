import React, { useEffect, useState } from 'react'
import {
  CommonActions,
  NavigationContainer,
  useNavigation,
  useNavigationState,
} from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import * as Notifications from 'expo-notifications'
import { useSelector } from 'react-redux'

import { StyleSheet } from 'react-native'
import { AuthNavigator } from './Auth.navigator'
import { PrimaryNavigator } from './Primary.navigator'
import { useAuthContext } from '../contexts/auth/auth.context'
import DeleteAccountLandingScreen from '../screens/DeleteAccountLanding'
import { RootState } from '../store'
import { useSendbirdContext } from '../contexts/senbird'
import Splash from '../screens/Splash'
import { palette } from '../theme'
import { BACKGROUND_NOTIFICATION_TASK } from '../constants'
import { sendbird } from '../../AppWrapper'
import { linkingConfig, navigationRef } from './utils/Linking.navigation'

import { handleDeepLinkAction } from '../service/DeepLink.service'
import { useInitApp } from '../hooks/use-init-app/use-init-app'
import { ForceUpdate } from './components/ForceUpdate/ForceUpdate.component'

import { ReferNavigation } from './Refer.navigation'
import { PRIMARY_NAVIGATOR } from './constants/navigation.constant'
import { useDebounce } from 'use-debounce'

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
  const navigation = useNavigation()
  const { user: authUser, token } = useSelector(
    (state: RootState) => state.auth
  )
  const [shouldUserLogin, setShouldUserLogin] = useState<boolean>(
    token && user?.profile_completed ? false : true || true
  )
  // const [debouncedShouldUserLogin] = useDebounce(shouldUserLogin, 2000)
  const routes= useNavigationState((state) => state?.routes)
  console.log(routes, 'routes')
  const {
    setUser: setContextUser, // TODO: ALI-> If we move the user state to redux for good then we dont even need this.
  } = useSendbirdContext()

  useEffect(() => {
    if (!user) return
    setContextUser(user)
  }, [user])

  /**
   * Register background task for PN
   */
  useEffect(() => {
    Notifications.registerTaskAsync(BACKGROUND_NOTIFICATION_TASK)
  }, [])

  // useEffect(() => {
  //   if(token){
  //     if (authUser?.profile_completed) {
  //       // if (shouldUserLogin) {
  //       //   setShouldUserLogin(false)
  //       console.log('routes ', routes)
  //       if(routes?.filter(item => item.name == PRIMARY_NAVIGATOR).length > 0){
  //         return
  //       }
  //         const resetAction = CommonActions.reset({
  //           index: 0,
  //           routes: [{ name: PRIMARY_NAVIGATOR }],
  //         })
  //         alert('reset primary')
  //         navigation.dispatch(resetAction)
  //         // navigation.navigate('PRIMARY_NAVIGATOR')
  //       // }
  //     }
  //   }
    
  // }, [authUser?.profile_completed, token])

  // useEffect(() => {
  //   if (!token) {
  //     const resetAction = CommonActions.reset({
  //       index: 0,
  //       routes: [{ name: 'AUTH_NAVIGATOR' }],
  //     })
  //     if (!shouldUserLogin) {
  //       setShouldUserLogin(true)
  //     }

  //     navigation.dispatch(resetAction)
  //   }
  // }, [token ? true : false])
  useEffect(() => {
    if(token && authUser?.profile_completed){
      setShouldUserLogin(false)
    } else if(!shouldUserLogin){
      setShouldUserLogin(true)
    }
  }, [token, authUser?.profile_completed])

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
      ) : (
          //!authUser?.profile_completed || !token 
          shouldUserLogin?
          <Stack.Screen name="AUTH_NAVIGATOR" component={AuthNavigator} /> :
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
  const { conversations } = useSelector((state: RootState) => state.matches)
  const { user, token } = useSelector((state: RootState) => state.auth)
  const [isReady, setReady] = useState<boolean>(false)
  const { initSendBird } = useSendbirdContext()
  const { isLowerThanMinimumVersion } = useInitApp()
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
      onReady={() => {
        if (user && Object.keys(user).length && token && user.profile_completed) {
          setReady(true)
        }
        // TODO: Due to branch referral link delay appear, set 5 seconds static delay
        setTimeout(() => {
          setReady(true)
        }, 5000)
      }}
      linking={linkingConfig({
        setPendingNotification,
        handleAction,
        setPendingDeeplinkAction,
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
    backgroundColor: palette.primary,
  },
})
