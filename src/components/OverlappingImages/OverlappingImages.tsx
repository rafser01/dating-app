import React, { useState } from 'react'

import {
  OverlappingImagesProps,
  OverlappingImageProps,
} from './OverlappingImages.props'
import Loader from '../Loader'
import {
  OverlappingImagesContainer,
  OverlappingImagesItem,
  OverlappingImagesItemLoader,
} from './OverlappingImages.styled'

const OverlappingImage = ({
  source,
  isOverlapp,
  size,
}: OverlappingImageProps) => {
  const [loading, setLoading] = useState(false)
  return (
    <>
      <OverlappingImagesItem
        source={source}
        isOverlapp={isOverlapp}
        size={size}
        onLoadStart={() => setLoading(true)}
        onLoadEnd={() => setLoading(false)}
      />
      {loading && (
        <OverlappingImagesItemLoader isOverlapp={isOverlapp} size={size}>
          <Loader />
        </OverlappingImagesItemLoader>
      )}
    </>
  )
}

const OverlappingImages = ({ sources, size = 120 }: OverlappingImagesProps) => {
  return (
    <OverlappingImagesContainer>
      {sources.map((item, index) => (
        <OverlappingImage
          key={index}
          source={{ uri: item }}
          isOverlapp={sources.length - 1 === index}
          size={size}
        />
      ))}
    </OverlappingImagesContainer>
  )
}

export default OverlappingImages
