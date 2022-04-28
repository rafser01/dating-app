import React from 'react'
import { useQuery } from 'react-query'

import { TUser } from '../../../../fetchers/users.types'
import { getUserProfile } from '../../../../fetchers/users'
import Image from '../../../Image'
import { ChatItemAvatarProps } from './ChatItemAvatar.props'

const ChatItemAvatar = ({ conversationsUser }: ChatItemAvatarProps) => {
  const { data: conversationUser } = useQuery<TUser, Error>(
    ['UserProfile', conversationsUser.user_id],
    () => getUserProfile(conversationsUser.user_id)
  )

  const avatarUrl = conversationUser?.avatar_url
  if (!avatarUrl) {
    return null
  }

  return (
    <Image
      url={avatarUrl}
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
  )
}

export default ChatItemAvatar
