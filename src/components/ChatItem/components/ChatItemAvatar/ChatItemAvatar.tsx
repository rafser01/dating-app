import React from 'react'
import Image from '../../../Image'
import { ChatItemAvatarProps } from './ChatItemAvatar.props'
import { ChatName } from '../../ChatItem.styled'
import { getAvatarUrl } from '../../../../utils/media'
import { CHAT_AVATAR_WIDTH, styles } from './ChatItemAvatar.styled'
import { View } from 'react-native'

const ChatItemAvatar = ({ conversationMember }: ChatItemAvatarProps) => {
  const avatarUrl = getAvatarUrl(conversationMember.avatar, CHAT_AVATAR_WIDTH)

  return !avatarUrl ? (
    <View style={styles.emptyAvatarContainer}>
      <ChatName>{`${conversationMember.nickname.charAt(0)}`}</ChatName>
    </View>
  ) : (
    <Image
      url={getAvatarUrl(conversationMember.avatar, CHAT_AVATAR_WIDTH)}
      style={styles.imageStyle}
      loaderStyle={styles.loaderStyle}
    />
  )
}

export default ChatItemAvatar
