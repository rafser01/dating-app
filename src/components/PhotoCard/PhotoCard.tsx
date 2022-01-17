import React, { useState } from 'react'

import Loader from '../Loader'
import { PhotoCardProps } from './PhotoCard.props'
import {
  PhotoCardContainer,
  PhotoCardImage,
  PhotoCardLoader,
} from './PhotoCard.styled'

const PhotoCard = ({ src }: PhotoCardProps) => {
  const [imageLoading, setImageLoading] = useState(false)
  return (
    <PhotoCardContainer>
      <PhotoCardImage
        source={{ uri: src }}
        onLoadStart={() => setImageLoading(true)}
        onLoadEnd={() => setImageLoading(false)}
      />
      {imageLoading && (
        <PhotoCardLoader>
          <Loader />
        </PhotoCardLoader>
      )}
    </PhotoCardContainer>
  )
}

export default PhotoCard
