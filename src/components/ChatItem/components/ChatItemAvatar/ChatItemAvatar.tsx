import React from 'react'
import { useQuery } from 'react-query'

import { TUser } from '../../../../fetchers/users.types'
import { getUserProfile } from '../../../../fetchers/users'
import Image from '../../../Image'
import { ChatItemAvatarProps } from './ChatItemAvatar.props'
import { ChatName } from '../../ChatItem.styled'
import { getAvatarImage, getAvatarUrl } from '../../../../utils/media'
import { styles } from './ChatItemAvatar.styled'
import { View } from 'react-native'

export const CHAT_AVATAR_WIDTH = 60

const ChatItemAvatar = ({ conversationsUser }: ChatItemAvatarProps) => {
  const { data: conversationUser, isLoading } = useQuery<TUser, Error>(
    ['UserProfile', conversationsUser.user_id],
    () => getUserProfile(conversationsUser.user_id)
  )

  const avatarUrl = getAvatarUrl(
    getAvatarImage(conversationUser),
    CHAT_AVATAR_WIDTH
  )

  return !avatarUrl && conversationUser && !isLoading ? (
    <View style={styles.emptyAvatarContainer}>
      <ChatName>{`${conversationUser?.first_name?.charAt(0)}`}</ChatName>
    </View>
  ) : (
    <Image
      url={avatarUrl}
      style={styles.imageStyle}
      loaderStyle={styles.loaderStyle}
    />
  )
}

export default ChatItemAvatar
