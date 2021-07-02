import React from 'react'
import { PhotoCardProps } from './PhotoCard.props'

//STYLES
import { PhotoCardContainer, PhotoCardimage } from './PhotoCard.styled'

function PhotoCard({ src }: PhotoCardProps) {
  return (
    <PhotoCardContainer>
      <PhotoCardimage
        source={{
          uri: src,
        }}
      />
    </PhotoCardContainer>
  )
}

export default PhotoCard
