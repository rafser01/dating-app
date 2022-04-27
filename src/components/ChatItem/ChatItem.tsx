import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { useQuery } from 'react-query'
import { find } from 'lodash'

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
import { useSendbirdContext } from '../../contexts/senbird'

const ChatItem = ({ user, onSelected }: ChatItemProps) => {
  const { data: conversationUser } = useQuery<TUser, Error>(
    ['UserProfile', user.user_id],
    () => getUserProfile(user.user_id)
  )

  const { channels, conversationsData } = useSendbirdContext()

  const conversations = conversationsData?.data || []

  const currentConversation =
    conversations && find(conversations, { channel_url: user.channel_url })
  const lastMessage = currentConversation && currentConversation.last_message

  const [isMessageRead, setIsMessageRead] = useState<boolean>(false)

  useEffect(() => {
    if (currentConversation) {
      if (currentConversation.unread_message_count === 0) {
        setIsMessageRead(true)
      }
      getUserNickName()
    }
  }, [currentConversation])

  const handleSelected = async () => {
    if (conversationUser) {
      onSelected(conversationUser, user.channel_url)
      const channel_url = user?.channel_url
      const channel = channel_url && channels[channel_url]
      if (channel) {
        await channel.markAsRead()
      }
    }
  }

  const [userNickName, setUserNickName] = useState<string | null>()

  const getUserNickName = async () => {
    if (user) {
      const name = conversationUser?.deleted
        ? `${conversationUser?.first_name} (Deleted)`
        : conversationUser?.first_name
      const channel_url = currentConversation?.channel_url
      if (name && channel_url) {
        setUserNickName(name)
        await storage.setString(channel_url, name)
      }
    }
  }

  return (
    <View>
      {conversationUser && (
        <>
          <ChatItemContainer onPress={handleSelected}>
            {conversationUser?.avatar_url && !conversationUser?.deleted && (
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
