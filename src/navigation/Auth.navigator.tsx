import React from 'react'
import { createNativeStackNavigator } from 'react-native-screens/native-stack'
import SignInScreen from '../screens/SignIn'

export type AuthParamList = {
  SIGN_IN_SCREEN: undefined
}

const Stack = createNativeStackNavigator<AuthParamList>()

export function AuthNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="SIGN_IN_SCREEN"
      screenOptions={{
        headerShown: false,
        gestureEnabled: true,
      }}>
      <Stack.Screen name="SIGN_IN_SCREEN" component={SignInScreen} />
    </Stack.Navigator>
  )
}
