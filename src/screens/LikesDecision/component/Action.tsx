import React from 'react'
import { Image, TouchableOpacity } from 'react-native'
import { View } from 'react-native-animatable'

import { styles } from '../LikesDecision.styles'
import StarIcon from '../../../assets/icons/super_like_icon.png'
import Button from '../../../components/Button'
import { palette, typography } from '../../../theme'
import { RestyleText } from '../../../components/ReStyleText'

type Props = {
  remainingSuperLikes?: number
  sendSuperLike?: () => void
  sendLike?: () => void
  likesText: string
  cancelText: string
  close?: () => void
  isSuperLike?: boolean
  hasSuperLikeFunc: boolean
}
export const Action: React.FC<Props> = ({
  likesText,
  remainingSuperLikes,
  sendSuperLike,
  sendLike,
  close,
  cancelText,
  hasSuperLikeFunc,
  isSuperLike,
}) => {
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
              {remainingSuperLikes}
            </RestyleText>
            <Image source={StarIcon} style={styles.superLikeIndicatorIcon} />
          </TouchableOpacity>
        )}
        <Button
          onPress={() => {
            if (sendLike) {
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
        <RestyleText style={styles.TextStyleForAndrd}>{cancelText}</RestyleText>
      </TouchableOpacity>
    </View>
  )
}
