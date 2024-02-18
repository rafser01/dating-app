import React from 'react'
import { Image, TouchableOpacity } from 'react-native'
import { View } from 'react-native-animatable'
import { styles } from '../LikesDecision.styles'
import StarIcon from '../../../assets/icons/super_like_icon.png'
import Button from '../../../components/Button'
import { palette, typography } from '../../../theme'
import { RestyleText } from '../../../components/ReStyleText'
import { useNavigation } from '@react-navigation/native'

type Props = {
  remainingSuperLikes?: number
  sendSuperLike?: () => void
  sendLike?: () => void
  likesText: string
  cancelText: string
  close?: () => void
  isSuperLike?: boolean
  hasSuperLikeFunc: boolean
  isSubscribe?: boolean
  isOutOfLikes?: boolean
}
/**
 * Task: When the user is out of likes and taps the "Send Like" button, display the Subscription Purchase page.
 *
 * Description: Users have a maximum of 8 likes for general users. After sending 8 likes, we prompt the subscription page.
 *
 * @prop {boolean} isSubscribe - Indicates whether the user has an active subscription.
 * @prop {boolean} isOutOfLikes - Indicates whether the user is out of likes(max:8).
 *
 * Comment: While props drilling is not an ideal solution, it serves the current purpose.
 * Consider refactoring using context or state management for better scalability.
 */

export const Action: React.FC<Props> = ({
  likesText,
  remainingSuperLikes,
  sendSuperLike,
  sendLike,
  close,
  cancelText,
  hasSuperLikeFunc,
  isSuperLike,
  isOutOfLikes,
  isSubscribe,
}) => {
  const navigation = useNavigation()
  return (
    <View>
      <View style={styles.actionContainer}>
        {hasSuperLikeFunc && (
          <TouchableOpacity
            disabled={!remainingSuperLikes}
            style={styles.superLikeBtn}
            onPress={sendSuperLike}>
            <RestyleText
              style={styles.TextStyleForAndrd}
              fontFamily={typography['poppins-semibold']}
              fontSize={15}>
              {remainingSuperLikes || ''}
            </RestyleText>
            <Image source={StarIcon} style={styles.superLikeIndicatorIcon} />
          </TouchableOpacity>
        )}
        <Button
          onPress={() => {
            if (isOutOfLikes && !isSubscribe) {
              navigation.navigate('SUBSCRIPTION_SCREEN')
            } else {
              sendLike()
            }
          }}
          style={
            hasSuperLikeFunc
              ? styles.sendLikeBtn
              : isSuperLike
              ? styles.reLikeOfSuperLikes
              : styles.reLikeButton
          }
          text={likesText}
          color={
            hasSuperLikeFunc
              ? palette.yellow2
              : isSuperLike
              ? palette.yellow2
              : palette.primary
          }
          textProps={{
            color: hasSuperLikeFunc
              ? palette.black
              : isSuperLike
              ? palette.black
              : palette.white,
            font: 'poppins-semibold',
            size: 14,
          }}
        />
      </View>
      <TouchableOpacity onPress={close} style={styles.cancelBtn}>
        <RestyleText style={styles.TextStyleForAndrd}>
          {cancelText || ''}
        </RestyleText>
      </TouchableOpacity>
    </View>
  )
}
