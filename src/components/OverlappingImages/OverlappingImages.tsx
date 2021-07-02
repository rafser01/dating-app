import React from 'react'

//PROPS TYPE
import { OverlappingImagesProps } from './OverlappingImages.props'

//STYLES
import {
  OverlappingImagesContainer,
  OverlappingImagesItem,
} from './OverlappingImages.styled'

const OverlappingImages = ({ srcs }: OverlappingImagesProps) => {
  return (
    <OverlappingImagesContainer>
      {srcs.map((item, index) => (
        <OverlappingImagesItem
          key={item}
          source={{ uri: item }}
          isOverlapp={srcs.length - 1 === index}
        />
      ))}
    </OverlappingImagesContainer>
  )
}

export default OverlappingImages
