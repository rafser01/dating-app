import React from 'react'

import Image from '../Image'
import { PhotoCardProps } from './PhotoCard.props'
import { PhotoCardContainer } from './PhotoCard.styled'
import { SCREEN_WIDTH } from '../../constants/layout'

const IMAGE_SIZE = SCREEN_WIDTH * 0.9

const PhotoCard = ({ imageUrl }: PhotoCardProps) => {
  return (
    <PhotoCardContainer>
      <Image
        url={imageUrl}
        style={{
          width: IMAGE_SIZE,
          height: IMAGE_SIZE,
          borderRadius: 8,
        }}
      />
    </PhotoCardContainer>
  )
}

export default PhotoCard
