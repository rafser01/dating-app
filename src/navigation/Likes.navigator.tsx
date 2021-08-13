import { createStackNavigator } from '@react-navigation/stack'
import React from 'react'
import LikesScreen from '../screens/Likes'
import { palette } from '../theme/palette'
import TabHeader from './components/TabHeader'

export type LikesParamList = {
  LIKES_SCREEN: undefined
}

const Stack = createStackNavigator<LikesParamList>()

export function LikesNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="LIKES_SCREEN"
      screenOptions={{
        // headerShown: false,

        header: () => <TabHeader title="" />,

        cardStyle: {
          backgroundColor: palette.background,
        },
      }}>
      <Stack.Screen name="LIKES_SCREEN" component={LikesScreen} />
    </Stack.Navigator>
  )
}
