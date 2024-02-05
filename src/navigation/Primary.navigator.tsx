import React, { memo, useEffect, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from 'react-query'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Animated, Linking, Platform, StyleSheet } from 'react-native'

import { useDispatch } from 'react-redux'

import * as Sentry from '@sentry/react-native'

import { isEmulator } from 'react-native-device-info'
import { phone } from 'phone'

import { HomeNavigator } from './Home.navigator'
import { UserNavigator } from './User.navigator'

import likeIcon from '../assets/icons/BottomTab/likeIcon.png'
import matchIcon from '../assets/icons/BottomTab/matchIcon.png'
import gatherHome from '../assets/icons/BottomTab/gather.png'
import { MatchesNavigator } from './Matches.navigator'
import { LikesNavigator } from './Likes.navigator'
import { useRouteContext } from '../contexts/route'
import { SCREEN_HEIGHT } from '../constants/layout'
import {
  getConversationsThunk,
  setMessages,
  updateConversations,
} from '../store/matches'
import store, {
  AppDispatch,
  getUserPreferenceThunk,
  getUserThunk,
  RootState,
  updateCheckScreens,
  updateReferAward,
} from '../store'

import {
  TCounters,
  TUserHistoryRequest,
  TUserUpdateRequest,
  TUserUpsertPushTokenRequest,
} from '../fetchers/users.types'
import {
  checkScreens,
  createUserEvents,
  getCounters,
  updateUserProfile,
  upsertUserPushToken,
} from '../fetchers/users'
import { isIOS } from '../utils/helper'
import { palette, theme, typography } from '../theme'
import { sendbird } from '../../AppWrapper'
import useNotificationBadge from '../hooks/use-notification-badge'
import { useSelector } from 'react-redux'


import { handleDeepLinkAction } from '../service/DeepLink.service'
import { useSendbirdContext } from '../contexts/senbird'
import {
  getSubsCriptionProductThunk,
  updateFeatureFlags,
} from '../store/common'
import {
  registerFCMToken,
  requestUserPermissionForFCMNotification,
} from '../utils/register-fcm-token'
import { testAutomationIds } from '../constants'
import { sortMessageBy } from '../utils/format-messages'
import { captureException } from '../utils/sentry'

import { ampli } from '../ampli'
import { getFeatureFlags } from '../fetchers/helper-api'
import { getAvatarImage, getAvatarUrl } from '../utils/media'
import { Image as RNImage } from 'react-native'
import { Box } from '../components/Box'
import { RestyleText } from '../components/ReStyleText'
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



 


    console.log('render primary')


  



  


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
              
              <Badge type='likes' />
            </Box>
          ),
        }}
      />
      <Tab.Screen
        name="MATCHES_NAVIGATOR"
        children={() => <MatchesNavigator setShowTab={setShowTab} />}
        options={{
          unmountOnBlur: true,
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
              
                <Badge type='matches' />
            </Box>
          ),
        }}
      />
      <Tab.Screen
        name="USER_NAVIGATOR"
        component={UserNavigator}
        options={{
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
