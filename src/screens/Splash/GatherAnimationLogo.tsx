import React from 'react'
import { StyleSheet } from 'react-native'
import LottieView from 'lottie-react-native'
import { Dimensions } from 'react-native'

const width = Dimensions.get('window').width

export const GatherAnimationLogo = () => {
  return (
    <LottieView
      source={require('../../assets/images/data.json')}
      autoPlay
      loop
      style={styles.container}
    />
  )
}

const styles = StyleSheet.create({
  container: { width: width / 2 },
})
