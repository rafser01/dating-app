import React from 'react'
import {createNativeStackNavigator, NativeStackNavigationProp} from 'react-native-screens/native-stack'
import {ParamListBase} from '@react-navigation/native'
import HomeScreen from '../screens/Home'

export type PrimaryParamList = {
  HOME_SCREEN: undefined
}

// Create primary drawer navigator
const StackNavigator = createNativeStackNavigator<PrimaryParamList>()

type PrimaryNavigatorProps = {
  navigation: NativeStackNavigationProp<ParamListBase>
}

export const PrimaryNavigator = (props: PrimaryNavigatorProps) => {
  return (
    <StackNavigator.Navigator initialRouteName="HOME_SCREEN">
      <StackNavigator.Screen name="HOME_SCREEN" component={HomeScreen} />
    </StackNavigator.Navigator>
  )
}
