import React from 'react'

import { OverlappingImagesProps } from './OverlappingImages.props'

import {
  OverlappingImagesContainer,
  OverlappingImagesItem,
} from './OverlappingImages.styled'

const OverlappingImages = ({ sources, size = 120 }: OverlappingImagesProps) => {
  return (
    <OverlappingImagesContainer>
      {sources.map((item, index) => (
        <OverlappingImagesItem
          key={item}
          source={{ uri: item }}
          isOverlapp={sources.length - 1 === index}
          size={size}
        />
      ))}
    </OverlappingImagesContainer>
  )
}

export default OverlappingImages
