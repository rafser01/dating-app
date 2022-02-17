import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { useQuery } from 'react-query'
import { find } from 'lodash'

import { getConversations } from '../../fetchers/conversations'
import {
  TConversationResponse,
  TMessage,
} from '../../fetchers/conversations.types'
import {
  ChatItemContainer,
  ChatItemTextContainer,
  ChatItemTitle,
  ChatItemMessage,
} from '../ChatItem/ChatItem.styled'
import { ChatItemProps } from './ChatItem.props'
import Divider from '../Divider'
import Image from '../Image'
import { storage } from '../../utils/storage'
import { TUser } from '../../fetchers/users.types'
import { getUserProfile } from '../../fetchers/users'
import useInterval from '../../hooks/use-interval'
import { useSendbirdContext } from '../../contexts/senbird'

const ChatItem = ({ user, onSelected }: ChatItemProps) => {
  const { data: conversationUser } = useQuery<TUser, Error>(
    ['UserProfile', user.user_id],
    () => getUserProfile(user.user_id)
  )

  const { channels, currentChannel } = useSendbirdContext()

  const { data: conversationsData, refetch } = useQuery<
    TConversationResponse,
    Error
  >(['Conversations'], () => getConversations())

  const conversations = conversationsData?.data || []

  const currentConversation =
    conversations && find(conversations, { channel_url: user.channel_url })
  const lastMessage = currentConversation && currentConversation.last_message

  useInterval(() => {
    if (conversationsData?.data) {
      refetch()
    }
  }, 3000)

  const handleSelected = () => {
    if (conversationUser) {
      onSelected(conversationUser, user.channel_url)
      const channel_url = user?.channel_url
      const channel = channel_url && channels[channel_url]
      if (channel) {
        channel.markAsRead()
      }
    }
    // if (lastMessage) {
    //   updateSetReadToStore(lastMessage)
    // }
  }

  const [isMessageRead, setIsMessageRead] = useState<boolean>(false)

  useEffect(() => {
    if (currentConversation) {
      if (currentConversation.unread_message_count === 0) {
        setIsMessageRead(true)
      }
      // if (currentConversation.unread_message_count > 0) {
      //   lastMessage && getReadFromStore(lastMessage)
      // }
      getUserNickName()
    }
  }, [currentConversation])

  useEffect(() => {
    isMyMessage()
  }, [lastMessage])

  const isMyMessage = async () => {
    if (lastMessage) {
      const isMe = lastMessage.user.user_id !== user.user_id
      isMe && setIsMessageRead(true)
    }
  }

  // const updateSetReadToStore = async (lastMessage: TMessage) => {
  //   const isMe = lastMessage.user.user_id !== user.user_id
  //   if (!isMe) {
  //     const MsgKey = lastMessage.message_id.toString()
  //     await storage.setString(MsgKey, 'read')
  //     setIsMessageRead(true)
  //   } else {
  //     const MsgKey = lastMessage.message_id.toString()
  //     await storage.setString(MsgKey, 'read')
  //     setIsMessageRead(true)
  //   }
  // }

  // const getReadFromStore = async (lastMessage: TMessage) => {
  //   const MsgKey = lastMessage.message_id.toString()
  //   const readState = await storage.getString(MsgKey)
  //   if (readState === 'read') {
  //     setIsMessageRead(true)
  //   }
  // }

  const [userNickName, setUserNickName] = useState<string | null>()

  const getUserNickName = async () => {
    if (user) {
      if (user?.nickname === 'None') {
        const name = conversationUser?.first_name
        const channel_url = currentConversation?.channel_url
        if (name && channel_url) {
          setUserNickName(name)
          await storage.setString(channel_url, name)
        }
      } else {
        setUserNickName(user?.nickname)
      }
    }
  }

  return (
    <View>
      <ChatItemContainer onPress={handleSelected}>
        {conversationUser?.avatar_url && (
          <Image
            url={conversationUser?.avatar_url}
            style={{
              width: 60,
              height: 60,
              borderRadius: 85,
            }}
            loaderStyle={{
              marginLeft: 38,
              marginTop: 19,
            }}
          />
        )}
        <ChatItemTextContainer>
          <ChatItemTitle read={isMessageRead}>{userNickName}</ChatItemTitle>
          {lastMessage && (
            <ChatItemMessage read={isMessageRead} numberOfLines={1}>
              {lastMessage?.message}
            </ChatItemMessage>
          )}
        </ChatItemTextContainer>
      </ChatItemContainer>
      <Divider mt={7.5} ml={12} mr={11} />
    </View>
  )
}

export default ChatItem
