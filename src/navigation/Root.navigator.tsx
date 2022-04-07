import React, { useMemo } from 'react'
import {
  NavigationContainer,
  NavigationContainerRef,
} from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { AuthNavigator } from './Auth.navigator'
import { PrimaryNavigator } from './Primary.navigator'
import { useAuthContext } from '../contexts/auth/auth.context'

export type RootParamList = {
  AUTH_NAVIGATOR: undefined
  PRIMARY_NAVIGATOR: undefined
}

// Create stack navigator
const Stack = createStackNavigator<RootParamList>()

const RootStack = () => {
  const { isLoggedIn, isProfileCompleted } = useAuthContext()

  const isAuthNavigator = useMemo(() => {
    if (!isLoggedIn) {
      return true
    }
    if (!isProfileCompleted) {
      return true
    }
    return false
  }, [isLoggedIn, isProfileCompleted])
  return (
    <Stack.Navigator
      initialRouteName="AUTH_NAVIGATOR"
      screenOptions={{
        gestureEnabled: true,
        cardStyle: {
          backgroundColor: 'white',
        },
      }}>
      {isAuthNavigator ? (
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
