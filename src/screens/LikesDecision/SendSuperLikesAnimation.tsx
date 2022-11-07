import React, { useEffect, useRef } from 'react'
import LottieView from 'lottie-react-native'
import { Animated, Easing } from 'react-native'
import { styles } from './LikesDecision.styles'

type Props = {
  stopAnimation: () => void
}

export const SendSuperLikesAnimation: React.FC<Props> = ({ stopAnimation }) => {
  const progress = useRef(new Animated.Value(0)).current
  useEffect(() => {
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
