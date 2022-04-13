import React from 'react'
import {
  NavigationContainer,
  NavigationContainerRef,
} from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { AuthNavigator } from './Auth.navigator'
import { PrimaryNavigator } from './Primary.navigator'
import { useAuthContext } from '../contexts/auth/auth.context'
import DeleteAccountLandingScreen from '../screens/DeleteAccountLanding'

export type RootParamList = {
  AUTH_NAVIGATOR: undefined
  PRIMARY_NAVIGATOR: undefined
  DELETE_ACCOUNT_LANDING_SCREEN: undefined
}

// Create stack navigator
const Stack = createStackNavigator<RootParamList>()

const RootStack = () => {
  const { isLoggedIn } = useAuthContext()

  return (
    <Stack.Navigator
      initialRouteName="AUTH_NAVIGATOR"
      screenOptions={{
        gestureEnabled: true,
        cardStyle: {
          backgroundColor: 'white',
        },
      }}>
      {!isLoggedIn ? (
        <Stack.Screen
          name="AUTH_NAVIGATOR"
          component={AuthNavigator}
          options={{
            headerShown: false,
            animationTypeForReplace: isLoggedIn ? 'push' : 'pop',
          }}
        />
      ) : (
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
