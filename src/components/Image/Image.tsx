import React, { useMemo } from 'react'
import FastImage from 'react-native-fast-image'

import { ImageProps } from './Image.props'

const Image = ({ url, style, onLoadEnd, onLoadStart }: ImageProps) => {
  const imageWidget = useMemo(() => {
    return (
      <FastImage
        onLoadStart={onLoadStart && onLoadStart}
        onLoadEnd={onLoadEnd && onLoadEnd}
        source={{
          uri: url,
          priority: FastImage.priority.normal,
        }}
        style={style}
      />
    )
  }, [url, style])

  return <>{imageWidget}</>
}

export default Image
