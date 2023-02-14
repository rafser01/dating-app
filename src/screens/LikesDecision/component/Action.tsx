import React from 'react'
import { Image, TouchableOpacity } from 'react-native'
import { View } from 'react-native-animatable'
import { Text } from '../../../components'
import { styles } from '../LikesDecision.styles'
import StarIcon from '../../../assets/icons/star.png'
import Button from '../../../components/Button'
import { palette } from '../../../theme'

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
          <TouchableOpacity disabled={remainingSuperLikes && remainingSuperLikes <= 0 ? true: false} style={styles.superLikeBtn} onPress={sendSuperLike}>
            <Text>{remainingSuperLikes}</Text>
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
          textProps={{ color: isSuperLike ? palette.black : palette.white }}
        />
      </View>
      <TouchableOpacity onPress={close} style={styles.cancelBtn}>
        <Text>{cancelText}</Text>
      </TouchableOpacity>
    </View>
  )
}
