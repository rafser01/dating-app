import React from 'react'
import { useQuery } from 'react-query'

import { getUserImages } from '../../fetchers/user_images'
import { TUserImage } from '../../fetchers/user_images.types'
import Image from '../Image'
import { LikeCardProps } from './LikeCard.props'
import {
  LikeCardContainer,
  LikeCardImageContainer,
  LikeCardName,
  LikeCardNameContainer,
} from './LikeCard.styled'

const LikeCard = ({ user, onPressed, disabled }: LikeCardProps) => {
  const { data: userImagesData } = useQuery<TUserImage[], Error>(
    ['UserImages', user.id],
    () => getUserImages(user.id)
  )

  const userImage = userImagesData ? userImagesData[0] : undefined

  return (
    <LikeCardContainer onPress={onPressed} disabled={disabled}>
      <LikeCardNameContainer>
        <LikeCardName>{user && user.first_name}</LikeCardName>
      </LikeCardNameContainer>
      <LikeCardImageContainer haveImage={!!userImage}>
        {userImage && (
          <Image
            url={userImage.url}
            style={{
              resizeMode: 'cover',
              height: '100%',
              width: '100%',
              borderBottomLeftRadius: 10,
              borderBottomRightRadius: 10,
            }}
          />
        )}
      </LikeCardImageContainer>
    </LikeCardContainer>
  )
}

export default LikeCard
