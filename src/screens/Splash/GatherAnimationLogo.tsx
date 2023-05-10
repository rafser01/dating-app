import React, { useEffect, useState } from 'react'
import { StyleSheet, Animated, Easing } from 'react-native'
import LottieView from 'lottie-react-native'
import { Dimensions } from 'react-native'

const width = Dimensions.get('window').width

export const GatherAnimationLogo = () => {
  const [lottieProgress] = useState(new Animated.Value(0))
  useEffect(() => {
    Animated.loop(
      Animated.timing(lottieProgress, {
        toValue: 1,
        duration: 4000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start()
  }, [])
  return (
    <LottieView
      source={require('../../assets/lottie/Gather_symbol_rigg.json')}
      autoPlay
      loop
      style={styles.container}
      progress={lottieProgress}
    />
  )
}

const styles = StyleSheet.create({
  container: { width: width / 3 },
})
