import { StyleSheet } from 'react-native'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'
import { palette } from '../../theme'

const MARGIN_X_MODAL = SCREEN_WIDTH * 0.05
const MARGIN_Y_MODAL = SCREEN_HEIGHT * (IS_BIG_SCREEN ? 0.23 : 0.15)
const IMAGE_SIZE = SCREEN_WIDTH * 0.6

export const styles = StyleSheet.create({
  modalContainer: {
    justifyContent: 'flex-start',
    borderRadius: 10,
    minHeight: 480,
    maxHeight: 500,
    marginVertical: MARGIN_Y_MODAL,
    marginHorizontal: MARGIN_X_MODAL,
    backgroundColor: palette.white,
    // marginTop: MARGIN_Y_MODAL,
    flex: 1,
  },
  imgStyle: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
  },
  titleStyle: {
    fontSize: 26,
  },

  descStyle: {
    marginTop: 15,
    fontSize: 14,
    color: palette.bold,
    paddingRight: 20,
  },
  buttonContainer: {
    marginTop: 35,
    width: '40%',
  },
  cancel: { alignItems: 'center', marginTop: 60 },
})
