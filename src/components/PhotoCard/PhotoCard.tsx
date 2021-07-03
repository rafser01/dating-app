import React from 'react'
import { PhotoCardProps } from './PhotoCard.props'

import { PhotoCardContainer, PhotoCardImage } from './PhotoCard.styled'

const PhotoCard = ({ src }: PhotoCardProps) => {
  return (
    <PhotoCardContainer>
      <PhotoCardImage
        source={{
          uri: src,
        }}
      />
    </PhotoCardContainer>
  )
}

export default PhotoCard
