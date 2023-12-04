import { StyleSheet } from 'react-native'
import { palette, typography } from '../../../theme'

import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants'
import { IS_BIG_SCREEN, IS_IOS } from '../../../constants/breakpoint'

export const MODAL_HEIGHT = SCREEN_HEIGHT * 0.6

/* Font Size - iPhone 11
* Title: 28
* Description: 14
* Cancel: 14
*/
const TITLE_FONT_SIZE = SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.848 : 1.110)
const DESC_FONT_SIZE = SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.425 : 0.555)
const CANCEL_FONT_SIZE = SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.425 : 0.555)

export const styles = StyleSheet.create({
  container: {
    justifyContent: 'flex-start',
    backgroundColor: palette.white,
    marginHorizontal: IS_IOS ? 10 : 15,
    borderRadius: 10,
  },
  closeContainer: {
    alignItems: 'flex-end',
    marginRight: 30,
    marginTop: 20,
  },
  radioUnselect: {
    width: 16,
    height: 16,
    borderRadius: 10,
    backgroundColor: palette.grey6,
    marginVertical: 14,
  },
  radioSelected: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginVertical: 14,
    borderColor: palette.primary,
    borderWidth: 7,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titleStyle: {
    paddingVertical: 20,
    width: '80%',
    fontSize: TITLE_FONT_SIZE,
  },
  descStyle: {
    width: '75%',
    fontSize: DESC_FONT_SIZE,
    lineHeight: 17,
    paddingVertical: 10,
    marginTop: 5,
  },
  cancel: {
    alignItems: 'center',
    marginTop: 40,
  },
  imgStyle: { 
    height: 11, 
    width: 11, 
    tintColor: palette.black 
  },
  heroImageStyle: {
     height: 150, 
     width: '90%', 
     marginTop: IS_IOS ? 0 : 30 
    },
  deletePauseHeroImage: {
    width: '80%',
    height: SCREEN_HEIGHT * 0.27,
    marginTop: 0,
  },
  deleteOrPauseContainer: {
    justifyContent: 'flex-start',
    backgroundColor: palette.white,
    marginHorizontal: IS_IOS ? 10 : 20,
    borderRadius: 10,
  },
  deleteOrPauseButton: {
    borderRadius: 30,
    paddingVertical: 16,
    paddingHorizontal: 25,
  },
  deleteOrPauseButtonLabel: {
    fontFamily: typography['poppins-semibold'],
    fontSize: 15,
  },
  deleteConfirmCloseIcon: {
    alignItems: 'flex-end',
    marginRight: 30,
    marginTop: 20,
  },
  cancelStyle: {
    fontSize: CANCEL_FONT_SIZE
  },
  blurEffect: { 
    position: 'absolute', 
    top: 0, 
    right: 0, 
    bottom: 0, 
    left: 0 
  },
})
