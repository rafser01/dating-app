import React from 'react'

import Image from '../Image'
import { PhotoCardProps } from './PhotoCard.props'
import { PhotoCardContainer } from './PhotoCard.styled'
import { SCREEN_WIDTH } from '../../constants/layout'

const IMAGE_SIZE = SCREEN_WIDTH * 0.9

const PhotoCard = ({ image }: PhotoCardProps) => {
  return (
    <PhotoCardContainer>
      <Image
        url={image.url}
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
