import React from 'react'
import Image from '../../../Image'
import { ChatItemAvatarProps } from './ChatItemAvatar.props'
import { ChatName } from '../../ChatItem.styled'
import { getAvatarUrl } from '../../../../utils/media'
import { CHAT_AVATAR_WIDTH, styles } from './ChatItemAvatar.styled'
import { View, Image as RNImage } from 'react-native'

const ChatItemAvatar: React.FC<ChatItemAvatarProps> = ({
  conversationMember,
  hasStarIcon,
}) => {
  const avatarUrl = getAvatarUrl(conversationMember.avatar, CHAT_AVATAR_WIDTH)

  return !avatarUrl ? (
    <View style={styles.emptyAvatarContainer}>
      <ChatName>{`${conversationMember.nickname.charAt(0)}`}</ChatName>
    </View>
  ) : (
    <View>
      <Image
        url={getAvatarUrl(conversationMember.avatar, CHAT_AVATAR_WIDTH)}
        style={styles.imageStyle}
        loaderStyle={styles.loaderStyle}
      />
      {hasStarIcon && (
        <View style={styles.starIconGroup}>
          <RNImage
            style={styles.starIcon}
            source={require('../../../../assets/icons/star-tiny.png')}
          />
        </View>
      )}
    </View>
  )
}

export default ChatItemAvatar
