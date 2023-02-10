import React from 'react'
import { View } from 'react-native-animatable'
import { Text } from '..'
import PhotoCard from '../PhotoCard'
import { TUser } from '../../fetchers/users.types'
import { TUserImage } from '../../fetchers/user_images.types'
import { palette } from '../../theme'
import { getImageUrl } from '../../utils/media'
import { styles } from '../../screens/LikesDecision/LikesDecision.styles'
import { ImageStyle } from 'react-native'
type Props = {
  friend: TUser
  id: string
  comment?: string
  isSuperLike?: boolean
  imageStyle?: ImageStyle
}
export const Photo: React.FC<Props> = ({
  friend,
  id,
  comment,
  isSuperLike,
  imageStyle,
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
          ]}
          >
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
      <PhotoCard
        imageStyle={imageStyle ? imageStyle : {}}
        imageUrl={getImage()}
      />
      {comment && <Comment />}
    </View>
  )
}
