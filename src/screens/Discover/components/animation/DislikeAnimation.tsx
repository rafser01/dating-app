import React from 'react'
import { Animated } from 'react-native'
import FastImage from 'react-native-fast-image'

import { DislikeAnimationProps } from './DislikeAnimation.props'
import { dislikeStyles } from './DislikeAnimation.styles'
import DislikeIcon from '../../../../assets/icons/dislike.png'
import HeartIcon from '../../../../assets/icons/heart_primary.png'
export const ProfileAnimation: React.FC<DislikeAnimationProps> = ({
  secondValue,
  thirdValue,
  type,
}) => {
  return (
    <Animated.View
      style={[
        dislikeStyles.container,
        {
          zIndex: secondValue.interpolate({
            inputRange: [0, 0.5, 1],
            outputRange: [0, 0, 10],
          }),
          opacity: secondValue.interpolate({
            inputRange: [0, 0.5, 1],
            outputRange: [0, 0.5, 1],
          }),
        },
      ]}>
      <Animated.View
        style={[
          dislikeStyles.iconAnimate,
          {
            opacity: thirdValue.interpolate({
              inputRange: [0, 0.5, 1],
              outputRange: [0, 0.5, 1],
            }),
            transform: [
              {
                scale: thirdValue.interpolate({
                  inputRange: [0, 0.5, 1],
                  outputRange: [0, 1, 2],
                }),
              },
            ],
          },
        ]}>
        <FastImage
          source={type == 'dislike' ? DislikeIcon : HeartIcon}
          style={dislikeStyles.image}
          resizeMode="contain"
        />
      </Animated.View>
    </Animated.View>
  )
}
