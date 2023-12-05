import React from 'react'
import { StyleSheet } from 'react-native'
import { Box } from '../../Box'
import { RestyleText } from '../../ReStyleText'
import { palette, typography } from '../../../theme'
import { SCREEN_WIDTH } from '../../../constants'


const HeaderTitle: React.FC<{ title: string }> = ({ title }) => {
  return (
    <Box>
      <Box flexDirection="row" style={styles.headerContainer}>
        <RestyleText style={styles.touchBtnStyle}>Cancel</RestyleText>
        <RestyleText style={styles.centerTextStyle}>{title}</RestyleText>
        <RestyleText style={styles.touchBtnStyle}>Done</RestyleText>
      </Box>
      <Box height={0.6} bg="grey6" width={SCREEN_WIDTH} />
    </Box>
  )
}

export default HeaderTitle

const styles = StyleSheet.create({
  headerContainer: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 10
  },
  touchBtnStyle: {
    fontFamily: typography['poppins-semibold'],
    color: palette.primary,
    font: 15
  },
  centerTextStyle: {
    fontFamily: typography['poppins-semibold'],
    color: palette.black,
    fontSize: 18
  }
})