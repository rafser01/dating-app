import { StyleSheet } from 'react-native'
import { palette } from '../../../theme'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants'
import { IS_IOS } from '../../../constants/breakpoint'

const MODAL_HEIGHT = SCREEN_HEIGHT * 0.505

console.log(SCREEN_HEIGHT * 0.033)

export const styles = StyleSheet.create({
  container: {
    justifyContent: 'flex-start',
    backgroundColor: palette.white,
    marginHorizontal: IS_IOS ? 10 : 15,
    borderRadius: 10,
  },
  closeContainer: {
    position: 'absolute',
    right: 20,
    top: 30,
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
  titleStyle: {
    paddingHorizontal: SCREEN_WIDTH * 0.072,
    paddingVertical: SCREEN_HEIGHT * 0.025,
    fontSize: 32,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SCREEN_WIDTH * 0.072,
  },
  descStyle: {
    width: '75%',
    fontSize: 14,
    lineHeight: 17,
    paddingVertical: IS_IOS ? 10 : 15,
    marginVertical: 5,
  },
  cancel: {
    alignItems: 'center',
    marginTop: SCREEN_HEIGHT * 0.044,
  },
  imgStyle: { height: 10, width: 10, tintColor: palette.black },
  heroImageStyle: { height: 150, width: '90%', marginTop: SCREEN_HEIGHT * 0.033 },
})
