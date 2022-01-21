import React, { useState, useMemo } from 'react'
import { Image as ReactImage } from 'react-native'

import Loader from '../Loader'
import { ImageLoader } from './Image.styled'
import { ImageProps } from './Image.props'

const Image = ({ url, style, loaderStyle }: ImageProps) => {
  const [loading, setLoading] = useState(false)
  const imageWidget = useMemo(() => {
    return (
      <ReactImage
        source={{ uri: url }}
        style={style}
        onLoadStart={() => setLoading(true)}
        onLoadEnd={() => setLoading(false)}
      />
    )
  }, [url, style])
  return (
    <>
      {imageWidget}
      {loading && (
        <ImageLoader style={loaderStyle}>
          <Loader color={loaderStyle?.color} />
        </ImageLoader>
      )}
    </>
  )
}

export default Image
