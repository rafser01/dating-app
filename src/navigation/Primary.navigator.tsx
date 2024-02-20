import React, { memo, useState } from 'react'

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Animated, StyleSheet } from 'react-native'

import { HomeNavigator } from './Home.navigator'
import { UserNavigator } from './User.navigator'

import likeIcon from '../assets/icons/BottomTab/likeIcon.png'
import matchIcon from '../assets/icons/BottomTab/matchIcon.png'
import gatherHome from '../assets/icons/BottomTab/gather.png'
import { MatchesNavigator } from './Matches.navigator'
import { LikesNavigator } from './Likes.navigator'

import { SCREEN_HEIGHT } from '../constants/layout'

import { RootState } from '../store'

import { isIOS } from '../utils/helper'
import { palette, theme } from '../theme'

import { useSelector } from 'react-redux'

import { testAutomationIds } from '../constants'

import { Image as RNImage } from 'react-native'
import { Box } from '../components/Box'

import { dynamicCSS } from '../utils/styleUtils'
import { Badge } from './components/Badge/Badge'
import { InItMessaging } from './components/init/initMessaging'
import { AvatarImage } from './components/Utilities/Avatar'
import { BottomTabController } from './components/init/BottomtabController'
import { Init_Data } from './components/init/initDATA'
import { InitialLoader } from './components/init/initialLoaderController'

export type PrimaryParamList = {
  HOME_NAVIGATOR: undefined
  LIKES_NAVIGATOR: undefined
  MATCHES_NAVIGATOR: undefined
  USER_NAVIGATOR: undefined
}

const Tab = createBottomTabNavigator()

const NavigagtorOfHome = () => {
  const [transform] = useState(new Animated.Value(0))
  // const { updateBadge } = useNotificationBadge()
  // const queryClient = useQueryClient()

  const { primaryNavigationDefaultRootName } = useSelector(
    (state: RootState) => state.navigationStore
  )

  // const channelHandler = new sendbird.ChannelHandler()
  // channelHandler.onMessageReceived = async (channel, message) => {
  //   dispatch(updateConversations({ ...channel, sort: true, user: user }))
  //   const messages = store?.getState().matches?.messages
  //   const previousMessage = messages[channel?.url]
  //   if (previousMessage) {
  //     const allMessages = [
  //       ...new Map(
  //         [...previousMessage, message].map((message) => [
  //           message['messageId'],
  //           message,
  //         ])
  //       ).values(),
  //     ]
  //     dispatch(
  //       setMessages({
  //         ...messages,
  //         [channel.url]: sortMessageBy(allMessages, 'createdAt'),
  //       })
  //     )
  //   } else {
  //     // New conversation.
  //     dispatch(getConversationsThunk())
  //   }
  //   await updateBadge(queryClient)
  // }

  //     sendbird.addChannelHandler('channel', channelHandler)

  const setShowTab = (value: boolean) => {
    const toValue = value ? 1 : 0
    Animated.timing(transform, {
      toValue,
      duration: 400,
      useNativeDriver: true,
    }).start()
  }

  return (
    <>
      <Tab.Navigator
        initialRouteName={primaryNavigationDefaultRootName || 'HOME_NAVIGATOR'}
        sceneContainerStyle={{
          backgroundColor: theme.colors.white,
        }}
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: palette.tintBlack,
            paddingTop: isIOS() ? 0 : 5,
            height: SCREEN_HEIGHT * 0.09,
            paddingBottom: isIOS() ? 15 : 0,
            position: 'absolute',
            transform: [
              {
                translateY: transform.interpolate({
                  inputRange: [0, 1],
                  outputRange: [200, 0],
                }),
              },
            ],
          },
          tabBarLabelStyle: {
            display: 'none',
          },
          tabBarIconStyle: {
            marginTop: isIOS() ? 15 : 0,
          },
        }}>
        <Tab.Screen
          name="HOME_NAVIGATOR"
          children={() => <HomeNavigator setShowTab={setShowTab} />}
          options={{
            tabBarIcon: ({ focused }) => (
              <Box flexDirection="row" marginBottom={'ten'}>
                <RNImage
                  source={gatherHome}
                  style={[
                    styles.iconStyle,
                    dynamicCSS(
                      'tintColor',
                      focused ? palette.white : palette.grey3
                    ),
                  ]}
                />
              </Box>
            ),
          }}
        />
        <Tab.Screen
          name="LIKES_NAVIGATOR"
          children={() => <LikesNavigator setShowTab={setShowTab} />}
          options={{
            unmountOnBlur: true,
            tabBarIcon: ({ focused }) => (
              <Box flexDirection="row" marginBottom={'ten'}>
                <RNImage
                  source={likeIcon}
                  style={[
                    styles.iconStyle,
                    dynamicCSS(
                      'tintColor',
                      focused ? palette.white : palette.grey3
                    ),
                  ]}
                />

                <Badge type="likes" />
              </Box>
            ),
          }}
        />
        <Tab.Screen
          name="MATCHES_NAVIGATOR"
          children={() => <MatchesNavigator setShowTab={setShowTab} />}
          options={{
            lazy: false,
            // unmountOnBlur: true,
            tabBarIcon: ({ focused }) => (
              <Box flexDirection="row" marginBottom={'ten'}>
                <RNImage
                  source={matchIcon}
                  style={[
                    styles.iconStyle,
                    dynamicCSS(
                      'tintColor',
                      focused ? palette.white : palette.grey3
                    ),
                  ]}
                />

                <Badge type="matches" />
              </Box>
            ),
          }}
        />
        <Tab.Screen
          name="USER_NAVIGATOR"
          component={UserNavigator}
          options={{
            lazy: false,
            tabBarIcon: ({ focused }) => (
              <Box flexDirection="row" marginBottom={'ten'}>
                <Box
                  height={30}
                  width={30}
                  borderColor={focused ? 'white' : undefined}
                  borderWidth={focused ? 2 : 0}
                  borderRadius={15}>
                  <AvatarImage />
                </Box>
              </Box>
            ),
            tabBarTestID: testAutomationIds.tabBarAccountTestID,
          }}
        />
      </Tab.Navigator>
      <InItMessaging />
      <BottomTabController setShowTab={setShowTab} />
      <Init_Data />
      <InitialLoader />
    </>
  )
}
export const PrimaryNavigator = memo(NavigagtorOfHome, () => true)
const styles = StyleSheet.create({
  iconStyle: {
    height: 25,
    width: 25,
  },
})
