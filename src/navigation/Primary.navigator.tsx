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

const Image = styled.Image<{ focused: boolean; size?: number }>`
  width: 24px;
  height: ${({ size }) => (size ? size : 25)}px;
  ${({ focused }) => focused && 'tint-color: white;'}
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

  useEffect(() => {
    if (currentRoute) {
      if (
        currentRoute === 'SURVEY_SCREEN' ||
        currentRoute === 'DELETE_ACCOUNT_LANDING_SCREEN'
      ) {
        currentRoute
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
            <Image source={HeartIcon} focused={focused} size={22} />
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
