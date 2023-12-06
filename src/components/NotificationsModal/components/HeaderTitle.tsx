import React from 'react'
import { StyleSheet, TouchableOpacity } from 'react-native'
import { Box } from '../../Box'
import { RestyleText } from '../../ReStyleText'
import { palette, typography } from '../../../theme'
import { SCREEN_WIDTH } from '../../../constants'
import { translate } from '../../../i18n'

const HeaderTitle: React.FC<{ title: string; onCloseModal: () => void }> = ({
  title,
  onCloseModal,
}) => {
  return (
    <Box>
      <Box flexDirection="row" style={styles.headerContainer}>
        <TouchableOpacity onPress={onCloseModal}>
          <RestyleText style={styles.touchBtnStyle}>
            {translate('common.cancel')}
          </RestyleText>
        </TouchableOpacity>
        <RestyleText style={styles.centerTextStyle}>{title}</RestyleText>
        <TouchableOpacity onPress={onCloseModal}>
          <RestyleText style={styles.touchBtnStyle}>
            {translate('common.done')}
          </RestyleText>
        </TouchableOpacity>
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
    paddingVertical: 10,
  },
  touchBtnStyle: {
    fontFamily: typography['poppins-semibold'],
    color: palette.primary,
    font: 15,
  },
  centerTextStyle: {
    fontFamily: typography['poppins-semibold'],
    color: palette.black,
    fontSize: 18,
  },
})
