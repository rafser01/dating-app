import React from 'react'
import LottieView from 'lottie-react-native'
export const GatherAnimationLogo = () => {
  return (
    <LottieView
      source={require('../../assets/images/data.json')}
      autoPlay
      loop
    />
  )
}
