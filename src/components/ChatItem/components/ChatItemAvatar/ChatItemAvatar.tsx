import React from 'react'
import { useQuery } from 'react-query'

import { StyleSheet } from 'react-native'
import { TUser } from '../../../../fetchers/users.types'
import { getUserProfile } from '../../../../fetchers/users'
import Image from '../../../Image'
import { ChatItemAvatarProps } from './ChatItemAvatar.props'
import { ChatAvatartContainer, ChatName } from '../../ChatItem.styled'
const ChatItemAvatar = ({ conversationsUser }: ChatItemAvatarProps) => {
  const { data: conversationUser, isLoading } = useQuery<TUser, Error>(
    ['UserProfile', conversationsUser.user_id],
    () => getUserProfile(conversationsUser.user_id)
  )

  const avatarUrl = conversationUser?.avatar_url

  return !avatarUrl && conversationUser && !isLoading ? (
    <ChatAvatartContainer>
      <ChatName>
        {`${conversationUser?.first_name?.charAt(0)}${
          conversationUser?.last_name?.charAt(0) || ''
        }`}
      </ChatName>
    </ChatAvatartContainer>
  ) : (
    <Image
      url={avatarUrl}
      style={styles.imageStyle}
      loaderStyle={styles.loaderStyle}
    />
  )
}

export default ChatItemAvatar

const styles = StyleSheet.create({
  imageStyle: {
    width: 60,
    height: 60,
    borderRadius: 85,
  },
  loaderStyle: {
    marginLeft: 38,
    marginTop: 19,
  },
})
