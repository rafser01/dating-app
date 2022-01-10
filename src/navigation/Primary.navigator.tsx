import React, { useEffect } from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { HomeNavigator } from './Home.navigator'
import { UserNavigator } from './User.navigator'
import styled from 'styled-components/native'
import HomeIcon from '../assets/icons/HomeIcon.png'
import HeartIcon from '../assets/icons/HeartIcon.png'
import MessagesIcon from '../assets/icons/MessagesIcon.png'
import UserIcon from '../assets/icons/UserIcon.png'
import { MatchesNavigator } from './Matches.navigator'
import { LikesNavigator } from './Likes.navigator'
import { useState } from 'react'
import { useRouteContext } from '../contexts/route'
import { useUserContext } from '../contexts/user'
import { SCREEN_HEIGHT } from '../constants/layout'
import { useConversationContext } from '../contexts/conversation'
import { useRoute } from '@react-navigation/native'
import { getFocusedRouteNameFromRoute } from '@react-navigation/native'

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

export const PrimaryNavigator = () => {
  const { currentRoute } = useRouteContext()
  const route = useRoute()
  const [showTab, setShowTab] = useState<boolean>(true)
  const { interestedUsers, getInterestedUsers } = useUserContext()
  const { conversations, getConversations } = useConversationContext()

  const [totalUnread, setTotalUnread] = useState(0)

  useEffect(() => {
    if (interestedUsers.length === 0) {
      getInterestedUsers()
    }
    if (conversations.length === 0) {
      // eslint-disable-next-line @typescript-eslint/no-extra-semi
      ;(async () => {
        await getConversations()
      })()
    }
    if (conversations.length > 0) {
      let unreadMgsCount = 0
      let unreadMessages = 0
      conversations
      conversations.map(
        (conversation) => (
          (unreadMgsCount = conversation?.unread_message_count),
          (unreadMessages += unreadMgsCount),
          setTotalUnread(unreadMessages)
        )
      )
    }
  }, [])

  useEffect(() => {
    const newRoute = getFocusedRouteNameFromRoute(route)
    if (newRoute) {
      if (newRoute === 'MATCHES_NAVIGATOR') {
        setShowTab(true)
      } else {
        return
      }
    }
    // const routeState = route?.state?.routes
    // const findMessageRoute = routeState?.map(item => {
    //   if (item?.name === 'MATCHES_NAVIGATOR') {
    //     const newRouteToFind = item?.state?.routes
    //     const findNewRoute = newRouteToFind?.map(item => {
    //       if (item?.name === 'MESSAGES_NAVIGATOR') {
    //         // console.log('Routes: ', item?.name)
    //         setShowTab(false)
    //       }
    //     })
    //   }
    // })
  }, [route])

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
          tabBarVisible: showTab,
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
          tabBarVisible: showTab,
          tabBarIcon: ({ focused }) => (
            <Item>
              <Image source={HeartIcon} focused={focused} size={22} />
              {!focused && interestedUsers?.length > 0 && (
                <ItemCountContainer>
                  <ItemCountText>{interestedUsers?.length}</ItemCountText>
                </ItemCountContainer>
              )}
            </Item>
          ),
        }}
      />
      <Tab.Screen
        name="MATCHES_NAVIGATOR"
        component={MatchesNavigator}
        options={{
          tabBarVisible: showTab,
          tabBarIcon: ({ focused }) => (
            <Item>
              <Image source={MessagesIcon} focused={focused} size={22} />
              {!focused && totalUnread > 0 && (
                <ItemCountContainer>
                  <ItemCountText>{totalUnread}</ItemCountText>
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
          tabBarVisible: showTab,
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
