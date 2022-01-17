import React, { useState } from 'react'
import { useQuery } from 'react-query'

import { getUserImages } from '../../fetchers/user_images'
import { TUserImage } from '../../fetchers/user_images.types'
import Text from '../Text'
import Loader from '../Loader'
import { LikeCardProps } from './LikeCard.props'
import {
  LikeCardContainer,
  LikeCardImage,
  LikeCardImageContainer,
  LikeCardName,
  LikeCardNameContainer,
  LikeCardLoader,
} from './LikeCard.styled'

const LikeCard = ({ user, onPressed, disabled }: LikeCardProps) => {
  const [imageLoading, setImageLoading] = useState(false)
  const { data: userImagesData, isLoading: loadingUserImages } = useQuery<
    TUserImage[],
    Error
  >(['UserImages'], () => getUserImages(user?.id))
  const userImages = userImagesData || []
  return (
    <LikeCardContainer onPress={onPressed} disabled={disabled}>
      <LikeCardNameContainer>
        <LikeCardName>{user && user.first_name}</LikeCardName>
      </LikeCardNameContainer>
      <LikeCardImageContainer haveImage={userImages.length > 0 ? true : false}>
        {!loadingUserImages && userImages.length > 0 && (
          <LikeCardImage
            source={{ uri: userImages[0].url }}
            onLoadStart={() => setImageLoading(true)}
            onLoadEnd={() => setImageLoading(false)}
          />
        )}
        {!loadingUserImages && userImages.length === 0 && (
          <Text>No image available</Text>
        )}
        {(loadingUserImages || imageLoading) && (
          <LikeCardLoader>
            <Loader />
          </LikeCardLoader>
        )}
      </LikeCardImageContainer>
    </LikeCardContainer>
  )
}

export default LikeCard
