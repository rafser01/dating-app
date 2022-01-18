import React, { useEffect } from 'react'
import {
  NavigationContainer,
  NavigationContainerRef,
} from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import { AuthNavigator } from './Auth.navigator'
import { PrimaryNavigator } from './Primary.navigator'
import { useAuthContext } from '../contexts/auth/auth.context'
import { useUserContext } from '../contexts/user'

export type RootParamList = {
  AUTH_NAVIGATOR: undefined
  PRIMARY_NAVIGATOR: undefined
}

// Create stack navigator
const Stack = createStackNavigator<RootParamList>()

const RootStack = () => {
  const { isLoggedIn, isInCompleted, accessToken, setInCompletedSession } =
    useAuthContext()
  const { userProfileCompleted, validateUserProfile } = useUserContext()

  // console.log('jshajdhsk 1: ', isInCompleted)
  // console.log('jshajdhsk 2: ', isLoggedIn)

  useEffect(() => {
    if (accessToken) {
      // eslint-disable-next-line @typescript-eslint/no-extra-semi
      ;(async () => {
        validateUserProfile()
      })()
    }
    if (userProfileCompleted) {
      setInCompletedSession(null)
    }
  }, [accessToken, userProfileCompleted])

  const handleNavigator = (): boolean => {
    if (isInCompleted && !isLoggedIn) {
      return true
    }
    if (isInCompleted && isLoggedIn) {
      return true
    }
    if (!userProfileCompleted && !isInCompleted && isLoggedIn) {
      return false
    }
    if (!isInCompleted && !isLoggedIn) {
      return true
    }
    if (userProfileCompleted === false) {
      return true
    }
    if (userProfileCompleted) {
      return false
    }
    return false
  }
  return (
    <Stack.Navigator
      initialRouteName="AUTH_NAVIGATOR"
      screenOptions={{
        gestureEnabled: true,
      }}>
      {handleNavigator() ? (
        <Stack.Screen
          name="AUTH_NAVIGATOR"
          component={AuthNavigator}
          options={{
            headerShown: false,
            animationTypeForReplace: isLoggedIn ? 'push' : 'pop',
          }}
        />
      ) : (
        <Stack.Screen
          name="PRIMARY_NAVIGATOR"
          component={PrimaryNavigator}
          options={{
            headerShown: false,
          }}
        />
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
