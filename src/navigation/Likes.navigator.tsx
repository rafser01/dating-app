import { createStackNavigator } from '@react-navigation/stack'
import React, { Dispatch, SetStateAction, useEffect } from 'react'
import LikesScreen from '../screens/Likes'
import LikesProfileScreen from '../screens/LikesProfile/LikesProfile'
import { palette } from '../theme/palette'
import TabHeader from './components/TabHeader'
import { RecommendedUser } from '../fetchers/users.types'
import { MessagesNavigator } from './Messages.navigator'
import MessageHeader from './components/MessageHeader'
import {
  getFocusedRouteNameFromRoute,
  useRoute,
} from '@react-navigation/native'

export type LikesParamList = {
  LIKES_SCREEN: undefined
  LIKES_PROFILE_SCREEN: { user: RecommendedUser; avatar: string | false | null }
  MESSAGES_NAVIGATOR: undefined
}

interface Props {
  setShowTab: Dispatch<SetStateAction<boolean>>
}

const Stack = createStackNavigator<LikesParamList>()

export function LikesNavigator({ setShowTab }: Props) {
  const route = useRoute()
  const newRoute = getFocusedRouteNameFromRoute(route)
  useEffect(() => {
    if (newRoute) {
      if (newRoute === 'MESSAGES_NAVIGATOR') {
        setShowTab(false)
      } else {
        setShowTab(true)
        return
      }
    }
  }, [newRoute])

  return (
    <Stack.Navigator
      initialRouteName="LIKES_SCREEN"
      screenOptions={{
        headerMode: 'screen',
        cardStyle: {
          backgroundColor: palette.background,
        },
      }}>
      <Stack.Screen
        name="LIKES_SCREEN"
        component={LikesScreen}
        options={{
          header: () => <TabHeader title="Likes You" />,
        }}
      />
      <Stack.Screen
        name="LIKES_PROFILE_SCREEN"
        children={({ navigation, route }) => (
          <LikesProfileScreen
            route={route}
            navigation={navigation}
            setShowTab={setShowTab}
          />
        )}
        options={{ headerShown: false }}
      />
      {/* 
      TODO: The following lines will be obsolete after April 02 and can be removed
      <Stack.Screen
        name="ITS_A_MATCH_SCREEN"
        component={ItsAMatchScreen}
        options={{ headerShown: false, cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS}}
      /> */}
      <Stack.Screen
        name="MESSAGES_NAVIGATOR"
        component={MessagesNavigator}
        options={{
          header: ({ navigation, route }) => (
            <MessageHeader
              onBack={() => navigation.navigate('LIKES_SCREEN')}
              params={route.params}
            />
          ),
        }}
      />
    </Stack.Navigator>
  )
}
