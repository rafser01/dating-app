import React from 'react'
import { createNativeStackNavigator } from 'react-native-screens/native-stack'
import LandingScreen from '../screens/Landing'
import SignInScreen from '../screens/SignIn'
import SignUpScreen from '../screens/SignUp'

export type AuthParamList = {
  SIGN_IN_SCREEN: undefined
  SIGN_UP_SCREEN: undefined
  LANDING_SCREEN: undefined
}

const Stack = createNativeStackNavigator<AuthParamList>()

export function AuthNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="LANDING_SCREEN"
      screenOptions={{
        gestureEnabled: true,
      }}>
      <Stack.Screen name="SIGN_IN_SCREEN" component={SignInScreen} />
      <Stack.Screen name="SIGN_UP_SCREEN" component={SignUpScreen} />
      <Stack.Screen
        name="LANDING_SCREEN"
        component={LandingScreen}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  )
}
