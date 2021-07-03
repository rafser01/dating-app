import React from 'react'

import { OverlappingImagesProps } from './OverlappingImages.props'

import {
  OverlappingImagesContainer,
  OverlappingImagesItem,
} from './OverlappingImages.styled'

const OverlappingImages = ({ srcs, size = 120 }: OverlappingImagesProps) => {
  return (
    <OverlappingImagesContainer>
      {srcs.map((item, index) => (
        <OverlappingImagesItem
          key={item}
          source={{ uri: item }}
          isOverlapp={srcs.length - 1 === index}
          size={size}
        />
      ))}
    </OverlappingImagesContainer>
  )
}

export default OverlappingImages
