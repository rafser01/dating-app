import React from 'react'
import { View, Platform, StyleSheet } from 'react-native'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { theme } from '../../theme'
import { Color } from '../../theme/color'

type ProgressType = {
  progress: number
}
const ProgressBar = ({ progress }: ProgressType) => {
  return (
    <View style={styles.container}>
      <View
        style={[
          styles.innerContainer,
          { width: Math.floor(SCREEN_WIDTH * progress) },
        ]}></View>
    </View>
  )
}

export default ProgressBar

const styles = StyleSheet.create({
  container: {
    width: SCREEN_WIDTH,
    height: 5,
    backgroundColor: theme.colors.white2,
    position: 'absolute',
    top: Platform.OS === 'ios' ? SCREEN_HEIGHT * 0.12 : SCREEN_HEIGHT * 0.09,
  },
  innerContainer: {
    height: 5,
    backgroundColor: Color.PURPLE,
  },
})
