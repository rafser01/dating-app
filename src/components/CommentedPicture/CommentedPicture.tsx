import React from 'react'
import { View } from 'react-native'
import { RecommendedUser } from '../../fetchers/users.types'
import { Photo } from '../ProfilePhoto/Photo'
import { styles } from './CommentedPicture.styles'

type Props = {
  me: RecommendedUser
  comment: string
  liked_image_id: string
  paddingHorizontal: number
  isSuperLike: boolean
}
export const CommentedPicture: React.FC<Props> = ({
  me,
  liked_image_id,
  comment,
  paddingHorizontal,
  isSuperLike,
}) => {
  return (
    <View style={{ paddingHorizontal: paddingHorizontal }}>
      <Photo
        imageStyle={styles.height100}
        friend={me as RecommendedUser}
        id={liked_image_id as string}
        comment={comment as string}
        isSuperLike={isSuperLike}
      />
    </View>
  )
}
