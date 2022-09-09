import { Animated } from 'react-native'

export interface DislikeAnimationProps {
  secondValue: Animated.Value
  thirdValue: Animated.Value
  type: 'like' | 'dislike'
}
