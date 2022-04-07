import React, { useEffect, useState } from 'react'
import styled from 'styled-components/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { useQuery } from 'react-query'

import { getMe, getUserInterested } from '../fetchers/users'
import { TUser } from '../fetchers/users.types'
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
import { useNavigation } from '@react-navigation/native'
import { useRef } from 'react'
import { Animated } from 'react-native'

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
  background-color: #842bd7;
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

const Tab = createBottomTabNavigator()

interface isNewMsg {
  lastMessageID: string
  channel_url: string
}

export const PrimaryNavigator = () => {
  const { currentRoute } = useRouteContext()
  const navigation = useNavigation()
  const [showTab, setShowTab] = useState<boolean>(true)
  const [totalUnread, setTotalUnread] = useState(0)
  const [lastUnreadMessages, setLastUnreadMessages] = useState<isNewMsg[]>([])
  const { data: user } = useQuery<TUser, Error>(['Me'], () => getMe())
  const { data: interestedUsersData, refetch: refetchInterestedUsers } =
    useQuery<TUser[], Error>(['UserInterested', user?.id], () =>
      getUserInterested()
    )
  const interestedUsersCount = interestedUsersData
    ? interestedUsersData.length
    : 0

  useEffect(() => {
    const refetchData = navigation.addListener(
      'focus',
      async () => await refetchInterestedUsers()
    )
    return refetchData
  }, [navigation])

  useEffect(() => {
    lastUnreadMessages && setTotalUnread(lastUnreadMessages.length)
  }, [lastUnreadMessages])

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

  //animations scripts
  const fadeAnim = useRef(new Animated.Value(showTab ? 1 : 0)).current

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: showTab ? 1 : 0,
      duration: 1000,
      useNativeDriver: true,
    }).start()
  }, [showTab])

  return (
    <Tab.Navigator
      initialRouteName="HOME_NAVIGATOR"
      sceneContainerStyle={{
        backgroundColor: 'white',
      }}
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#191919',
          paddingBottom: 15,
          transform: [
            {
              translateY: fadeAnim.interpolate({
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
          marginTop: 15,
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
        component={LikesNavigator}
        options={{
          tabBarIcon: ({ focused }) => (
            <Item>
              <Image source={HeartIcon} focused={focused} size={22} />
              {!focused && interestedUsersCount > 0 && (
                <ItemCountContainer>
                  <ItemCountText>{interestedUsersCount}</ItemCountText>
                </ItemCountContainer>
              )}
            </Item>
          ),
        }}
      />
      <Tab.Screen
        name="MATCHES_NAVIGATOR"
        children={() => (
          <MatchesNavigator
            setShowTab={setShowTab}
            setLastUnreadMessages={setLastUnreadMessages}
          />
        )}
        options={{
          tabBarIcon: ({ focused }) => (
            <Item>
              <Image source={MessagesIcon} focused={focused} size={22} />
              {focused && totalUnread && totalUnread > 0 ? (
                <ItemCountContainer>
                  <ItemCountText>{totalUnread}</ItemCountText>
                </ItemCountContainer>
              ) : null}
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
        }}
      />
    </Tab.Navigator>
  )
}
