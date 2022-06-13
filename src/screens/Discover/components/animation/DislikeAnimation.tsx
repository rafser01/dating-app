import React from 'react'
import { Animated, Image } from 'react-native'

import { DislikeAnimationProps } from './DislikeAnimation.props'
import { dislikeStyles } from './DislikeAnimation.styles'
import DislikeIcon from '../../../../assets/icons/dislike.png'

export const DislikeProfileAnimation: React.FC<DislikeAnimationProps> = ({
  secondValue,
  thirdValue,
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
        <Image
          source={DislikeIcon}
          style={dislikeStyles.dislikeImage}
          resizeMode="contain"
        />
      </Animated.View>
    </Animated.View>
  )
}
