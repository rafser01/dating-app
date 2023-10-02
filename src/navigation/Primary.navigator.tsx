import React, { useEffect, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from 'react-query'
import styled from 'styled-components/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Animated, Linking, Platform } from 'react-native'
import * as Notifications from 'expo-notifications'
import { useDispatch } from 'react-redux'
import crashlytics from '@react-native-firebase/crashlytics'
import * as Sentry from '@sentry/react-native'
import DeviceInfo from 'react-native-device-info'
import { isEmulator } from 'react-native-device-info'
import { phone } from 'phone'

import { HomeNavigator } from './Home.navigator'
import { UserNavigator } from './User.navigator'

import HomeIcon from '../assets/icons/HomeIcon.png'
import HeartIcon from '../assets/icons/HeartIcon.png'
import MessagesIcon from '../assets/icons/MessagesIcon.png'
import UserIcon from '../assets/icons/UserIcon.png'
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
import { Color } from '../theme/color'
import { theme } from '../theme'
import { sendbird } from '../../AppWrapper'
import useNotificationBadge from '../hooks/use-notification-badge'
import { useSelector } from 'react-redux'

import { registerForPushNotificationsAsync } from '../utils'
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
import { normalizePhone } from '../utils/normalize-phone'
import { ampli } from '../ampli'
import { getFeatureFlags } from '../fetchers/helper-api'

const Image = styled.Image<{ focused: boolean; size?: number }>`
  width: 24px;
  height: ${({ size }) => (size ? size : 25)}px;
  ${({ focused }) => focused && 'tint-color: white;'}
`

const ItemCountText = styled.Text`
  text-align: center;
  font-size: 8px;
  color: white;
  font-weight: bold;
`
const ItemCountContainer = styled.View`
  width: 18px;
  height: 18px;
  border-radius: 10px;
  align-self: center;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  position: relative;
  margin-left: -5px;
  bottom: ${SCREEN_HEIGHT * 0.01}px;
  background-color: ${Color.PURPLE};
`

const Item = styled.View`
  flex-direction: row;
  padding-bottom: 10px;
`

export type PrimaryParamList = {
  HOME_NAVIGATOR: undefined
  LIKES_NAVIGATOR: undefined
  MATCHES_NAVIGATOR: undefined
  USER_NAVIGATOR: undefined
}

let deeplinkEvent

const Tab = createBottomTabNavigator()

export const PrimaryNavigator = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { currentRoute } = useRouteContext()
  const [showTab, setShowTab] = useState<boolean>(true)
  const [transform] = useState(new Animated.Value(0))
  const { updateBadge } = useNotificationBadge()
  const queryClient = useQueryClient()
  const { initSendBird } = useSendbirdContext()
  const { data: countersData } = useQuery<TCounters, Error>({
    queryKey: ['Counters'],
    queryFn: () => getCounters(),
  })

  const { isSendBirdConnected } = useSelector(
    (state: RootState) => state.matches
  )
  const { primaryNavigationDefaultRootName } = useSelector(
    (state: RootState) => state.navigationStore
  )
  const { user, isAwardFailed } = useSelector((state: RootState) => state.auth)

  const { mutate: mutateUpsertUserPushToken } = useMutation(
    (body: TUserUpsertPushTokenRequest) => upsertUserPushToken(body),
    {
      onError: (error) => {
        captureException(error as Error, '', '')
      },
    }
  )

  const { mutate: mutateUserProfileShown } = useMutation(
    (body: TUserHistoryRequest) => createUserEvents(body),
    {
      onError: (e) => {
        captureException(e as Error, '', '')
      },
    }
  )

  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: () => {
        dispatch(getUserThunk())
      },
      onError: (e) => captureException(e as Error, '', ''),
    }
  )

  useEffect(() => {
    if (!countersData) return
    const likes = countersData?.number_likes
    const matches = countersData?.number_matches
    const total = likes + matches
    if (total > 0) {
      Notifications.setBadgeCountAsync(total)
    }
  }, [countersData?.number_likes, countersData?.number_matches])

  useEffect(() => {
    if (user) {
      if (
        phone(user?.mobile_number).isValid &&
        phone(user.mobile_number)?.countryCode
      ) {
        try {
          const user_id = normalizePhone(
            user?.mobile_number?.split(
              phone(user?.mobile_number || '')?.countryCode as string
            )[1]
          )
          ampli.identify(user_id)
        } catch (error) {
          captureException(
            error as Error,
            'Amplitude set user in case of existing user',
            ''
          )
        }
      }
      Sentry.setExtra('userMobile', user?.mobile_number)
      Sentry.setExtra('userId', user?.id)
      mutateUserProfileShown({
        event: 'profile_shown',
        platform: Platform.OS as 'ios' | 'android',
      })
    }
    DeviceInfo.getUniqueId().then((id) => Sentry.setExtra('deviceId', id))

    if (!deeplinkEvent) {
      deeplinkEvent = Linking.addEventListener('url', handleDeepLink)
    }

    dispatch(getUserThunk())
    dispatch(getUserPreferenceThunk())
  }, [])
  useEffect(() => {
    if (isAwardFailed) {
      // TODO: commended regular referral award
      // navigation.navigate('REFER', { screen: 'NotQualifyForRefer' })
      dispatch(updateReferAward('reset'))
    }
  }, [isAwardFailed])

  const handleDeepLink = ({ url }: { url: string }) => {
    handleDeepLinkAction({ path: url })
  }
  useEffect(() => {
    if (currentRoute) {
      if (
        currentRoute === 'SURVEY_SCREEN' ||
        currentRoute === 'DELETE_ACCOUNT_LANDING_SCREEN' ||
        currentRoute === 'CHATS_SCREEN' ||
        currentRoute === 'PROFILE_SCREEN'
      ) {
        setShowTab(false)
      } else {
        setShowTab(true)
      }
    } else {
      setShowTab(true)
    }
  }, [currentRoute])

  const channelHandler = new sendbird.ChannelHandler()
  channelHandler.onMessageReceived = async (channel, message) => {
    dispatch(updateConversations({ ...channel, sort: true }))
    const messages = store?.getState().matches?.messages
    const previousMessage = messages[channel?.url]
    if (previousMessage) {
      const allMessages = [
        ...new Map(
          [...previousMessage, message].map((message) => [
            message['messageId'],
            message,
          ])
        ).values(),
      ]
      dispatch(
        setMessages({
          ...messages,
          [channel.url]: sortMessageBy(allMessages, 'createdAt'),
        })
      )
    } else {
      // New conversation.
      dispatch(getConversationsThunk())
    }
    await updateBadge(queryClient)
  }

  useEffect(() => {
    if (sendbird.currentUser) {
      sendbird.removeAllChannelHandlers()
      sendbird.addChannelHandler('channel', channelHandler)
    } else {
      initSendBird()
    }
    return () => {
      sendbird.removeChannelHandler('channel')
    }
  }, [isSendBirdConnected])

  const getValue = () => {
    switch (currentRoute) {
      case 'CHATS_SCREEN':
        setShowTab(false)
        return 0
      default:
        return showTab ? 1 : 0
    }
  }
  useEffect(() => {
    Animated.timing(transform, {
      toValue: getValue(),
      duration: 1000,
      useNativeDriver: true,
    }).start()
  }, [showTab])

  const isRequireToken = () => {
    if (
      user?.push_enabled_likes_refresh ||
      user?.push_enabled_new_likes ||
      user?.push_enabled_new_matches ||
      user?.push_enabled_new_messages
    ) {
      return true
    }
  }

  useEffect(() => {
    dispatch(getConversationsThunk())
    dispatch(getSubsCriptionProductThunk())
    if (isRequireToken()) {
      const initializeExpoToken = async () => {
        const token = await registerForPushNotificationsAsync()
        return token
      }
      const initializeFCMToken = async () => {
        const response = await requestUserPermissionForFCMNotification()

        const fcmToken = await registerFCMToken()
        return { permission: response, fcmToken }
      }

      // Note: While we added permission two times from two packages, but permission will be asked one time

      const registerPN = async () => {
        const isVirtualDevice = await isEmulator()
        if (!isVirtualDevice) {
          const expoToken = await initializeExpoToken()
          const { permission, fcmToken } = await initializeFCMToken()
          // Note: We will remove expo push in near future. That's why did not considered expo token here
          if (!permission) {
            mutateUpdateUserProfile({
              push_enabled_likes_refresh: false,
              push_enabled_new_likes: false,
              push_enabled_new_matches: false,
              push_enabled_new_messages: false,
            })
          }
          mutateUpsertUserPushToken({
            expo_push_token: expoToken || '',
            fcm_push_token: fcmToken || '',
          })
        }
      }
      registerPN()
    }

    setUserDataInCrashReport()
  }, [])

  useEffect(() => {
    checkScreens()
      .then((response) => {
        dispatch(updateCheckScreens(response))
      })
      .catch((e) => {
        captureException(e as Error, '', '')
      })
    getFeatureFlags()
      .then((response) => {
        dispatch(
          updateFeatureFlags({
            feature_dc_chicago_campaign:
              response?.feature_dc_chicago_campaign || false,
          })
        )
      })
      .catch((e) => captureException(e as Error, '', ''))
  }, [])

  const setUserDataInCrashReport = async () => {
    await crashlytics().setUserId(user?.id || '')
    await crashlytics().setAttribute('mobile', user?.mobile_number || '')
  }
  return (
    <Tab.Navigator
      initialRouteName={primaryNavigationDefaultRootName || 'HOME_NAVIGATOR'}
      sceneContainerStyle={{
        backgroundColor: theme.colors.white,
      }}
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#191919',
          paddingTop: isIOS() ? 0 : 5,
          height: isIOS() ? '9%' : '9%',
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
            <Item>
              <Image source={HomeIcon} focused={focused} />
            </Item>
          ),
        }}
      />
      <Tab.Screen
        name="LIKES_NAVIGATOR"
        children={() => <LikesNavigator setShowTab={setShowTab} />}
        options={{
          unmountOnBlur: true,
          tabBarIcon: ({ focused }) => (
            <Item>
              <Image source={HeartIcon} focused={focused} size={22} />
              {!!countersData?.number_likes && countersData?.number_likes > 0 && (
                <ItemCountContainer>
                  <ItemCountText>{countersData?.number_likes}</ItemCountText>
                </ItemCountContainer>
              )}
            </Item>
          ),
        }}
      />
      <Tab.Screen
        name="MATCHES_NAVIGATOR"
        children={() => <MatchesNavigator setShowTab={setShowTab} />}
        options={{
          unmountOnBlur: true,
          tabBarIcon: ({ focused }) => (
            <Item>
              <Image source={MessagesIcon} focused={focused} size={22} />
              {!!countersData?.number_matches &&
                countersData?.number_matches > 0 && (
                  <ItemCountContainer>
                    <ItemCountText>
                      {countersData?.number_matches}
                    </ItemCountText>
                  </ItemCountContainer>
                )}
            </Item>
          ),
        }}
      />
      <Tab.Screen
        name="USER_NAVIGATOR"
        component={UserNavigator}
        options={{
          tabBarIcon: ({ focused }) => (
            <Item>
              <Image source={UserIcon} focused={focused} />
            </Item>
          ),
          tabBarTestID: testAutomationIds.tabBarAccountTestID,
        }}
      />
    </Tab.Navigator>
  )
}
