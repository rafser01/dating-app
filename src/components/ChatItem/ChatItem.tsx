import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { useQuery } from 'react-query'
import { find } from 'lodash'

import { getUserImages } from '../../fetchers/user_images'
import { TUserImage } from '../../fetchers/user_images.types'
import { getConversations } from '../../fetchers/conversations'
import { TConversationResponse } from '../../fetchers/conversations.types'

import {
  ChatItemContainer,
  ChatItemTextContainer,
  ChatItemTitle,
  ChatItemMessage,
} from '../ChatItem/ChatItem.styled'
import { ChatItemProps } from './ChatItem.props'
import Divider from '../Divider'
import Image from '../Image'

const ChatItem = ({ user, onSelected }: ChatItemProps) => {
  const { data: userImagesData } = useQuery<TUserImage[], Error>(
    ['UserImages'],
    () => getUserImages(user?.user_id)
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
  )
  const conversations = conversationsData?.data || []

  const currentConversation =
    conversations && find(conversations, { channel_url: user.channel_url })
  const lastMessage = currentConversation && currentConversation.last_message
  const unreadMessage =
    currentConversation && !!currentConversation.unread_message_count

  const handleSelected = () => {
    onSelected(user, userImage || null)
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
          <ChatItemTitle read={!unreadMessage}>{user.nickname}</ChatItemTitle>
          {lastMessage && (
            <ChatItemMessage read={!unreadMessage}>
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
