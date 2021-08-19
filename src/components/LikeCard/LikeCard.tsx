import React from 'react'
import { LikeCardProps } from './LikeCard.props'
import {
  LikeCardContainer,
  LikeCardImage,
  LikeCardImageContainer,
  LikeCardName,
  LikeCardNameContainer,
} from './LikeCard.styled'

const LikeCard = ({ name, uri, onPressed }: LikeCardProps) => {
  return (
    <LikeCardContainer onPress={onPressed}>
      <LikeCardNameContainer>
        <LikeCardName>{name}</LikeCardName>
      </LikeCardNameContainer>
      <LikeCardImageContainer>
        <LikeCardImage source={{ uri }} />
      </LikeCardImageContainer>
    </LikeCardContainer>
  )
}

export default LikeCard
