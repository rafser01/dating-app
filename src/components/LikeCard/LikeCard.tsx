import React from 'react'
import { useEffect } from 'react'
import { useUserImageContext, useUserImages } from '../../contexts/user-image'
import Text from '../Text'
import { LikeCardProps } from './LikeCard.props'
import {
  LikeCardContainer,
  LikeCardImage,
  LikeCardImageContainer,
  LikeCardName,
  LikeCardNameContainer,
} from './LikeCard.styled'

const LikeCard = ({ user, onPressed, disabled }: LikeCardProps) => {
  const { getUserImages } = useUserImageContext()
  const userImages = useUserImages(user.id)
  useEffect(() => {
    if (userImages.length === 0) {
      getUserImages(user.id)
    }
  }, [])
  return (
    <LikeCardContainer onPress={onPressed} disabled={disabled}>
      <LikeCardNameContainer>
        <LikeCardName>{user && user.first_name}</LikeCardName>
      </LikeCardNameContainer>
      <LikeCardImageContainer haveImage={userImages.length > 0 ? true : false}>
        {userImages.length > 0 ? (
          <LikeCardImage source={{ uri: userImages[0].url }} />
        ) : (
          <Text>No image available</Text>
        )}
      </LikeCardImageContainer>
    </LikeCardContainer>
  )
}

export default LikeCard
