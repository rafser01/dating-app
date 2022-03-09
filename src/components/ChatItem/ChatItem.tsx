import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { useQuery } from 'react-query'
import { find } from 'lodash'

import { getConversations } from '../../fetchers/conversations'
import {
  TConversationResponse,
  // TMessage,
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

interface isNewMsg {
  lastMessageID: string
  channel_url: string
}

const ChatItem = ({
  user,
  onSelected,
  setLastUnreadMessages,
}: ChatItemProps) => {
  const { data: conversationUser } = useQuery<TUser, Error>(
    ['UserProfile', user.user_id],
    () => getUserProfile(user.user_id)
  )

  const { channels } = useSendbirdContext()

  const { data: conversationsData, refetch } = useQuery<
    TConversationResponse,
    Error
  >(['Conversations'], () => getConversations())

  const conversations = conversationsData?.data || []

  const currentConversation =
    conversations && find(conversations, { channel_url: user.channel_url })
  const lastMessage = currentConversation && currentConversation.last_message

  const [isMessageRead, setIsMessageRead] = useState<boolean>(false)
  const [lastMgs, setLastMgs] = useState<isNewMsg[]>([])
  // let lastMessages = []

  useInterval(() => {
    if (conversationsData?.data) {
      refetch()
    }
  }, 3000)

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
    unreadCount()
  }

  useEffect(() => {
    isMyMessage()
    readState()
  }, [lastMessage, conversationsData])

  useEffect(() => {
    setLastUnreadMessages(lastMgs)
  }, [lastMgs])

  const unreadCount = async () => {
    if (lastMessage) {
      setIsMessageRead(true)
      const lastMessageID = lastMessage.message_id.toString()
      const msgChannel = currentConversation.channel_url
      await storage.setString(lastMessageID, lastMessageID)
      if (lastMgs) {
        const filteredMgs = lastMgs.filter(
          (item) => item?.channel_url !== msgChannel
        )
        setLastMgs(filteredMgs)
        setLastUnreadMessages(filteredMgs)
      }
    }
  }

  const readState = async () => {
    if (lastMessage) {
      const lastMessageID = lastMessage.message_id.toString()
      const isMessageInStore = await storage.getString(lastMessageID)
      if (!isMessageInStore) {
        const isMyMessage = lastMessage.user.user_id !== user.user_id
        const msgChannel = currentConversation.channel_url
        const found =
          lastMgs && lastMgs.find((item) => item?.channel_url === msgChannel)
        const isNewMsg = {
          lastMessageID: lastMessageID,
          channel_url: msgChannel,
        }
        !isMyMessage && !found && setLastMgs([...lastMgs, isNewMsg])
      }
    }
  }

  const isMyMessage = async () => {
    if (lastMessage) {
      if (lastMessage.user.user_id !== user.user_id) {
        setIsMessageRead(true)
      } else {
        const lastMessageID = lastMessage.message_id.toString()
        const isMessageInStore = await storage.getString(lastMessageID)
        if (isMessageInStore) {
          setIsMessageRead(true)
        } else {
          setIsMessageRead(false)
        }
      }
    }
  }

  // const updateSetReadToStore = async (lastMessage: TMessage) => {
  //   if (lastMessage.user.user_id !== user.user_id) {
  //     const MsgKey = lastMessage.message_id.toString()
  //     await storage.setString(MsgKey, 'read-isMe')
  //     setIsMessageRead(true)
  //   } else {
  //     const MsgKey = lastMessage.message_id.toString()
  //     await storage.setString(MsgKey, 'read-notMe')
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
      const name = conversationUser?.first_name
      const channel_url = currentConversation?.channel_url
      if (name && channel_url) {
        setUserNickName(name)
        await storage.setString(channel_url, name)
      }
      // if (user?.nickname === 'None') {
      //   const name = conversationUser?.first_name
      //   const channel_url = currentConversation?.channel_url
      //   if (name && channel_url) {
      //     setUserNickName(name)
      //     await storage.setString(channel_url, name)
      //   }
      // } else {
      //   setUserNickName(user?.nickname)
      // }
    }
  }

  return (
    <View>
      {conversationUser && (
        <>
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
        </>
      )}
    </View>
  )
}

export default ChatItem
