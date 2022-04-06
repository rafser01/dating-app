import React, { useEffect, useState } from 'react'
import styled from 'styled-components/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { useQuery } from 'react-query'
// import { find } from 'lodash'

import { getMe, getUserInterested } from '../fetchers/users'
import { getConversations } from '../fetchers/conversations'
import { TUser } from '../fetchers/users.types'
import {
  TConversation,
  TConversationResponse,
} from '../fetchers/conversations.types'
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
import { storage } from '../utils/storage'
import { useNavigation } from '@react-navigation/native'
import useInterval from '../hooks/use-interval'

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
  const [showTab, setShowTab] = useState<boolean>(true)
  const [totalUnread, setTotalUnread] = useState(0)
  const [lastUnreadMessages, setLastUnreadMessages] = useState<isNewMsg[]>([])
  const [lastMessageID] = useState('')
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [conversations, setConversations] = useState<
    TConversation[] | undefined
  >([])

  const navigation = useNavigation()

  const { data: user } = useQuery<TUser, Error>(['Me'], () => getMe())
  const { data: interestedUsersData, refetch: refetchInterestedUsers } =
    useQuery<TUser[], Error>(['UserInterested', user?.id], () =>
      getUserInterested()
    )
  // const interestedUsers = interestedUsersData || []
  const interestedUsersCount = interestedUsersData
    ? interestedUsersData.length
    : 0

  const { data: conversationsData, refetch: refetchConversations } = useQuery<
    TConversationResponse,
    Error
  >(['Conversations'], () => getConversations())

  useEffect(() => {
    const refetchData = navigation.addListener(
      'focus',
      async () => await refetchInterestedUsers()
    )
    return refetchData
  }, [navigation])

  useEffect(() => {
    const refetchData = navigation.addListener(
      'focus',
      async () => await refetchConversations()
    )
    return refetchData
  }, [navigation])

  useInterval(() => {
    const refetchData = async () => await storage.getString(lastMessageID)
    refetchData()
  }, 3000)

  useEffect(() => {
    conversationsData && setConversations(conversationsData?.data)
  }, [conversationsData])

  useEffect(() => {
    lastUnreadMessages && setTotalUnread(lastUnreadMessages.length)
  }, [lastUnreadMessages])

  // useEffect(() => {
  //   if (conversations && conversations?.length > 0) {
  //     conversations.forEach(async (item: TConversation) => {
  //       const currentConversation =
  //         conversations &&
  //         find(conversations, { channel_url: item.channel_url })
  //       setLastMessageID((item?.last_message?.message_id).toString())
  //       if (
  //         currentConversation &&
  //         currentConversation.unread_message_count > 0
  //       ) {
  //         // const msgID = (item?.last_message?.message_id).toString()
  //         // const msgReadState = await storage.getString(msgID)
  //         let unreadMessages = 0
  //         unreadMessages += item?.unread_message_count || 0
  //         setTotalUnread(unreadMessages)
  //         // if (!msgReadState) {
  //         //   // console.log('i got here')
  //         // }
  //       } else {
  //         setTotalUnread(0)
  //       }
  //     })
  //   } else {
  //     setTotalUnread(0)
  //   }
  // }, [conversations, conversationsData])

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
        // component={MatchesNavigator}
        children={() => (
          <MatchesNavigator
            setShowTab={setShowTab}
            setLastUnreadMessages={setLastUnreadMessages}
          />
        )}
        options={{
          tabBarVisible: showTab,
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
