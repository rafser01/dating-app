import { StyleSheet } from 'react-native'
import { palette } from '../../../theme'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants'
import { IS_IOS } from '../../../constants/breakpoint'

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
  titleStyle: {
    paddingVertical: SCREEN_HEIGHT * 0.022,
    fontSize: IS_IOS ? 28 : 32,
  },
  descStyle: {
    fontSize: 13,
  },
  cancel: {
    alignItems: 'center',
    marginTop: 40,
  },
  imgStyle: { height: 10, width: 10, tintColor: palette.black },
  congratsExcitedHeroImage: {
    height: SCREEN_WIDTH * 0.58,
    width: '90%',
    marginTop: SCREEN_HEIGHT * 0.02,
    resizeMode: 'center',
  },
  buttonContainer: {
    borderRadius: 40,
    paddingVertical: 17,
    paddingHorizontal: 25,
    // width: '60%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
  },
})
