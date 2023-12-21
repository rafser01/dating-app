import React, { useEffect, useRef, useState } from 'react'
import { MaterialIndicator as Indicator } from 'react-native-indicators'

import { Animated, StyleSheet, View } from 'react-native'
import Image from '../Image'
import { PhotoCardProps } from './PhotoCard.props'
import { SCREEN_WIDTH } from '../../constants/layout'
import Reanimated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'

import { palette } from '../../theme'

const IMAGE_SIZE_90 = SCREEN_WIDTH * 0.9
const IMAGE_SIZE_80 = SCREEN_WIDTH * 0.85

const PhotoCard = ({
  imageUrl,
  imageStyle,
  isAnimate,
  onLoadEnd,
  hasImageLoader,
}: PhotoCardProps) => {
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
  const isImageLoading = useSharedValue(0)
  const loaderStyle = useAnimatedStyle(() => ({
    width: width,
    height: width,
    transform: [
      {
        scale: interpolate(isImageLoading.value, [0, 1], [0, 1]),
      },
    ],
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    backgroundColor: palette.transparent,
    opacity: interpolate(isImageLoading.value, [0, 1], [0, 1]),
  }))
  if (hasImageLoader) {
    return (
      <Reanimated.View>
        <Image
          onLoadEnd={() => {
            isImageLoading.value = withTiming(0, { duration: 300 })
            onLoadEnd && onLoadEnd()
          }}
          onLoadStart={() => {
            isImageLoading.value = withTiming(1, { duration: 300 })
          }}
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
        <Reanimated.View style={loaderStyle}>
          <Indicator color={palette.grey5} size={30} />
        </Reanimated.View>
      </Reanimated.View>
    )
  }
  return (
    <View>
      <Image
        onLoadEnd={onLoadEnd}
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
})
