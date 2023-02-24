import React, { useEffect, useRef, useState } from 'react'

import { Animated, StyleSheet, View } from 'react-native'
import Image from '../Image'
import { PhotoCardProps } from './PhotoCard.props'
import { SCREEN_WIDTH } from '../../constants/layout'

const IMAGE_SIZE_90 = SCREEN_WIDTH * 0.9
const IMAGE_SIZE_80 = SCREEN_WIDTH * 0.85

const PhotoCard = ({ imageUrl, imageStyle, isAnimate }: PhotoCardProps) => {
  const [width, setWidth] = useState(IMAGE_SIZE_90)
  const widthAnimate = useRef(
    new Animated.Value(Math.abs(SCREEN_WIDTH * 0.9))
  ).current

  useEffect(() => {
    if (isAnimate) {
      Animated.timing(widthAnimate, {
        useNativeDriver: true,
        toValue: IMAGE_SIZE_80,
        duration: 100,
      }).start()
    }
  }, [])
  useEffect(() => {
    widthAnimate.addListener((v) => {
      setWidth(v.value)
    })
  })
  return (
    <View style={styles.photoCardContainer}>
      <Image
        url={imageUrl}
        style={[
          styles.imageStyle,
          { ...imageStyle },
          {
            width: width,
            height: imageStyle?.height ? imageStyle?.height : width,
          },
        ]}
      />
    </View>
  )
}

export default PhotoCard

const styles = StyleSheet.create({
  imageStyle: {
    borderRadius: 8,
  },
  photoCardContainer: {
    marginTop: 8,
    marginBottom: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
})
