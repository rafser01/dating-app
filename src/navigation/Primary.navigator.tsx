import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { HomeNavigator } from './Home.navigator'
import { MessagesNavigator } from './Messages.navigator'
import { UserNavigator } from './User.navigator'
import styled from 'styled-components/native'
import HomeIcon from '../assets/icons/home.png'
import MessagesIcon from '../assets/icons/messages.png'
import UserIcon from '../assets/icons/user.png'
import { MatchesNavigator } from './Matches.navigator'

const Image = styled.Image<{ focused: boolean }>`
  width: 25px;
  height: 25px;
  ${({ focused }) => focused && 'tint-color: white;'}
`

export type PrimaryParamList = {
  HOME_NAVIGATOR: undefined
  MATCHES_NAVIGATOR: undefined
  USER_NAVIGATOR: undefined
}

const Tab = createBottomTabNavigator()

export const PrimaryNavigator = () => {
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
          tabBarIcon: ({ focused }) => (
            <Image source={UserIcon} focused={focused} />
          ),
        }}
      />
    </Tab.Navigator>
  )
}
