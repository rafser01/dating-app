import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { useQuery } from 'react-query'
import { find } from 'lodash'

import { getUserImages } from '../../fetchers/user_images'
import { TUserImage } from '../../fetchers/user_images.types'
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

const ChatItem = ({ user, onSelected }: ChatItemProps) => {
  const { data: userImagesData } = useQuery<TUserImage[], Error>(
    ['UserImages', user.user_id],
    () => getUserImages(user.user_id)
  )

  const { data: otherUser } = useQuery<TUser, Error>(
    ['UserProfile', user.user_id],
    () => getUserProfile(user.user_id)
  )

  const [userImage, setUserImage] = useState<TUserImage | undefined>()

  useEffect(() => {
    if (userImagesData) {
      const userFirstImage = userImagesData[0]
      setUserImage(userFirstImage)
    }
  }, [userImagesData])

  const { data: conversationsData } = useQuery<TConversationResponse, Error>(
    ['Conversations'],
    () => getConversations()
    // {
    //   refetchInterval: 2000,
    //   refetchIntervalInBackground: true,
    // }
  )
  const conversations = conversationsData?.data || []

  const currentConversation =
    conversations && find(conversations, { channel_url: user.channel_url })
  const lastMessage = currentConversation && currentConversation.last_message
  // const unreadMessage =
  //   currentConversation && !!currentConversation.unread_message_count

  const handleSelected = () => {
    onSelected(user, userImage || null)
    if (lastMessage) {
      updateSetReadToStore(lastMessage)
    }
  }

  const [isMessageRead, setIsMessageRead] = useState<boolean>(false)

  useEffect(() => {
    if (currentConversation) {
      if (currentConversation.unread_message_count === 0) {
        setIsMessageRead(true)
      }
      if (currentConversation.unread_message_count > 0) {
        //TODO: We need to update the sendbird message read fetched from server to read.
        // console.log('unread msg count from sendbird not updated is:  ', currentConversation.unread_message_count )
        lastMessage && getReadFromStore(lastMessage)
      }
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

  const updateSetReadToStore = async (lastMessage: TMessage) => {
    const MsgKey = lastMessage.message_id.toString()
    await storage.setString(MsgKey, 'read')
    setIsMessageRead(true)
  }

  const getReadFromStore = async (lastMessage: TMessage) => {
    const MsgKey = lastMessage.message_id.toString()
    const readState = await storage.getString(MsgKey)
    if (readState === 'read') {
      setIsMessageRead(true)
    }
  }

  const [userNickName, setUserNickName] = useState<string | null>()

  const getUserNickName = async () => {
    if (user) {
      if (user?.nickname === 'None') {
        const name = otherUser?.first_name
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
        {userImage && (
          <Image
            url={userImage.url}
            style={{
              width: 60,
              height: 60,
              borderRadius: 85,
            }}
            loaderStyle={{
              marginLeft: 23,
              marginTop: 15,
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
