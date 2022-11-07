import React from 'react'
import { View } from 'react-native-animatable'
import { Text } from '../../../components'
import PhotoCard from '../../../components/PhotoCard'
import { TUser } from '../../../fetchers/users.types'
import { TUserImage } from '../../../fetchers/user_images.types'
import { palette } from '../../../theme'
import { getImageUrl } from '../../../utils/media'
import { styles } from '../LikesDecision.styles'
type Props = {
  friend: TUser
  id: string
  comment?: string
  isSuperLike?: boolean
}
export const Photo: React.FC<Props> = ({
  friend,
  id,
  comment,
  isSuperLike,
}) => {
  const getImage = () => {
    const image = friend?.images?.filter(
      (image: TUserImage) => image.id == id
    )[0]

    return getImageUrl(image)
  }

  const Comment = () => {
    return (
      <>
        <View
          style={[
            styles.photoComment,
            {
              backgroundColor: isSuperLike
                ? palette.lightYellow
                : palette.purpleLight,
            },
          ]}>
          <Text size={16}>{comment}</Text>
          <View
            style={[
              styles.leftArrow,
              {
                borderBottomColor: isSuperLike
                  ? palette.lightYellow
                  : palette.purpleLight,
              },
            ]}></View>
        </View>
      </>
    )
  }

  return (
    <View>
      <PhotoCard imageUrl={getImage()} />
      {comment && <Comment />}
    </View>
  )
}
