import React, { useEffect } from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { HomeNavigator } from './Home.navigator'
import { UserNavigator } from './User.navigator'
import styled from 'styled-components/native'
import HomeIcon from '../assets/icons/home.png'
import HeartIcon from '../assets/icons/heart-outline.png'
import MessagesIcon from '../assets/icons/messages.png'
import UserIcon from '../assets/icons/user.png'
import { MatchesNavigator } from './Matches.navigator'
import { LikesNavigator } from './Likes.navigator'
import { useState } from 'react'
import { useRouteContext } from '../contexts/route'
import { useUserContext } from '../contexts/user'
import { SCREEN_HEIGHT } from '../constants/layout'

const Image = styled.Image<{ focused: boolean; size?: number }>`
  width: 24px;
  height: ${({ size }) => (size ? size : 25)}px;
  ${({ focused }) => focused && 'tint-color: white;'}
`

const LikesCountText = styled.Text`
  text-align: center;
  font-size: 8px;
  color: white;
  font-weight: bold;
`
const LikesCountContainer = styled.View`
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

const LikesItem = styled.View`
  flex-direction: row;
`

export type PrimaryParamList = {
  HOME_NAVIGATOR: undefined
  LIKES_NAVIGATOR: undefined
  MATCHES_NAVIGATOR: undefined
  USER_NAVIGATOR: undefined
}

const Tab = createBottomTabNavigator()

export const PrimaryNavigator = () => {
  const { currentRoute } = useRouteContext()
  const [showTab, setShowTab] = useState<boolean>(true)
  const { interestedUsers, getInterestedUsers } = useUserContext()

  useEffect(() => {
    if (interestedUsers.length === 0) {
      getInterestedUsers()
    }
  }, [])

  useEffect(() => {
    if (currentRoute) {
      if (
        currentRoute === 'SURVEY_SCREEN' ||
        currentRoute === 'DELETE_ACCOUNT_LANDING_SCREEN'
      ) {
        setShowTab(false)
      } else {
        setShowTab(true)
      }
    } else {
      setShowTab(true)
    }
  }, [currentRoute])

  return (
    <Tab.Navigator
      initialRouteName="HOME_NAVIGATOR"
      tabBarOptions={{
        style: {
          backgroundColor: '#191919',
          paddingBottom: 15,
        },
        labelStyle: {
          display: 'none',
        },
        iconStyle: {
          marginTop: 15,
        },
      }}>
      <Tab.Screen
        name="HOME_NAVIGATOR"
        component={HomeNavigator}
        options={{
          tabBarIcon: ({ focused }) => (
            <Image source={HomeIcon} focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="LIKES_NAVIGATOR"
        component={LikesNavigator}
        options={{
          tabBarIcon: ({ focused }) => (
            <LikesItem>
              <Image source={HeartIcon} focused={focused} size={22} />
              {!focused && interestedUsers?.length > 0 && (
                <LikesCountContainer>
                  <LikesCountText>{interestedUsers?.length}</LikesCountText>
                </LikesCountContainer>
              )}
            </LikesItem>
          ),
        }}
      />
      <Tab.Screen
        name="MATCHES_NAVIGATOR"
        component={MatchesNavigator}
        options={{
          tabBarIcon: ({ focused }) => (
            <Image source={MessagesIcon} focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="USER_NAVIGATOR"
        component={UserNavigator}
        options={{
          tabBarVisible: showTab,
          tabBarIcon: ({ focused }) => (
            <Image source={UserIcon} focused={focused} />
          ),
        }}
      />
    </Tab.Navigator>
  )
}
