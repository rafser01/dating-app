import React from 'react'
import { MaterialIndicator as Indicator } from 'react-native-indicators'
import { Box } from '../Box'
import { StyleSheet } from 'react-native'
import { palette } from '../../theme'

export const FullScreenLoader = () => {
  return (
    <Box style={styles.loader}>
      <Indicator color={palette.grey5} size={40} />
    </Box>
  )
}

const styles = StyleSheet.create({
  loader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: palette.gradientBgLight,
    opacity: 0.9,
    justifyContent: 'center',
    alignItems: 'center',
  },
})
