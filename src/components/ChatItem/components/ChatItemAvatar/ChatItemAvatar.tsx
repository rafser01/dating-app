import React from 'react'
import Image from '../../../Image'
import { ChatItemAvatarProps } from './ChatItemAvatar.props'
import { getAvatarUrl } from '../../../../utils/media'
import { CHAT_AVATAR_WIDTH, styles } from './ChatItemAvatar.styled'
import { View, Image as RNImage, StyleSheet } from 'react-native'
import { RestyleText } from '../../../ReStyleText'
import { typography } from '../../../../theme'

const ChatItemAvatar: React.FC<ChatItemAvatarProps> = ({
  conversationMember,
  hasStarIcon,
}) => {
  const avatarUrl = getAvatarUrl(conversationMember.avatar, CHAT_AVATAR_WIDTH)

  return !avatarUrl ? (
    <View style={styles.emptyAvatarContainer}>
      <RestyleText style={RNstyles.chatName}>{`${
        conversationMember?.nickname?.charAt(0) || ''
      }`}</RestyleText>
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
            source={require('../../../../assets/icons/star.png')}
          />
        </View>
      )}
    </View>
  )
}

export default ChatItemAvatar

const RNstyles = StyleSheet.create({
  chatName: {
    fontFamily: typography.alata,
    fontSize: 20,
  },
})
