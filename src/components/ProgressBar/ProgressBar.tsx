import React from 'react'
import { StyleSheet } from 'react-native'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { typography } from '../../theme'

import { Box } from '../Box'
import { RestyleText } from '../ReStyleText'

type Props = {
  text?: string
}
const ProgressBar: React.FC<Props> = ({ text }) => {
  return (
    <Box
      position="absolute"
      style={styles.container}
      flexDirection="column"
      justifyContent="center"
      alignItems="center">
      <Box style={styles.textGroup}>
        {text && (
          <RestyleText
            fontFamily={typography.poppins}
            fontSize={12}
            color="grey9">
            {text}
          </RestyleText>
        )}
      </Box>
      <Box backgroundColor="black" height={100}></Box>
    </Box>
  )
}

export default ProgressBar

const styles = StyleSheet.create({
  // container: {
  //   width: SCREEN_WIDTH,
  //   height: 5,
  //   backgroundColor: theme.colors.white2,
  //   position: 'absolute',
  //   top: Platform.OS === 'ios' ? SCREEN_HEIGHT * 0.12 : SCREEN_HEIGHT * 0.09,
  // },
  // innerContainer: {
  //   height: 5,
  //   backgroundColor: Color.PURPLE,
  // },

  textGroup: { justifyContent: 'flex-end', height: '55%' },
  container: { height: SCREEN_HEIGHT * 0.22, width: SCREEN_WIDTH },
})
