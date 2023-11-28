import { StyleSheet } from 'react-native'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'
import { palette } from '../../theme'

const MARGIN_X_MODAL = SCREEN_WIDTH * 0.05
const IMAGE_SIZE = SCREEN_WIDTH * 0.6

export const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-start',
    alignContent:'center',
    alignSelf:'center',
    borderRadius: 10,
    minHeight: 460,
    maxHeight: 480,
    marginHorizontal: MARGIN_X_MODAL,
    backgroundColor: palette.white,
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
