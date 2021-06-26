import React, {useContext, useEffect} from 'react'
// import SplashScreen from 'react-native-splash-screen'
import {
  NavigationContainer,
  NavigationContainerRef,
} from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack';
import { AuthNavigator } from './Auth.navigator'
import { PrimaryNavigator } from './Primary.navigator'
import { AuthContext } from '../contexts/auth/auth.context';
// import {AuthContext} from '../contexts/auth/auth.context'

export type RootParamList = {
  AUTH_NAVIGATOR: undefined
  PRIMARY_NAVIGATOR: undefined
}

// Create stack navigator
const Stack = createStackNavigator<RootParamList>()

const RootStack = () => {
  const {isLoggedIn, loading} = useContext(AuthContext)

  // useEffect(() => {
  //   if(!loading)
  //     SplashScreen.hide()
  // }, [loading])

  if(loading) return null

  return (
    <Stack.Navigator
      initialRouteName="AUTH_NAVIGATOR"
      screenOptions={{
        gestureEnabled: true
      }}>
      {!isLoggedIn ? (
        <Stack.Screen
          name="AUTH_NAVIGATOR"
          component={AuthNavigator}
          options={{
            headerShown: false,
            animationTypeForReplace: isLoggedIn? 'push' : 'pop',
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
