import React, { useEffect, useRef } from 'react'
import LottieView from 'lottie-react-native'
import { Animated, Easing } from 'react-native'
import { styles } from './LikesDecision.styles'

type Props = {
  stopAnimation: () => void
  firstValue: Animated.Value
}

export const SendSuperLikesAnimation: React.FC<Props> = ({
  stopAnimation,
  firstValue,
}) => {
  const progress = useRef(new Animated.Value(0)).current
  useEffect(() => {
    firstValue &&
      Animated.timing(firstValue, {
        duration: 700,
        toValue: 1,
        useNativeDriver: true,
      }).start()
    Animated.timing(progress, {
      toValue: 1,
      easing: Easing.ease,
      duration: 2000,
      useNativeDriver: true,
    }).start(stopAnimation)
  }, [])
  return (
    <LottieView
      source={require('../../assets/lottie/star.json')}
      autoPlay
      progress={progress}
      style={styles.superLikeAnimation}
    />
  )
}
