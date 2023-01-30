import React from 'react'
import { StyleSheet, View } from 'react-native'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants'
import { palette } from '../../theme'

export const DefaultScreen = () => {
  return <View style={styles.container} />
}

const styles = StyleSheet.create({
  container: {
    height: SCREEN_HEIGHT,
    width: SCREEN_WIDTH,
    backgroundColor: palette.primary,
    flex: 1,
  },
})
