import { StyleSheet } from 'react-native'
import { palette } from '../../../theme'
import { SCREEN_HEIGHT } from '../../../constants'

const MODAL_HEIGHT = SCREEN_HEIGHT * 0.63

export const styles = StyleSheet.create({
  container: {
    justifyContent: 'flex-start',
    backgroundColor: palette.white,
    marginHorizontal: 10,
    height: MODAL_HEIGHT,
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
    paddingVertical: 20,
    fontSize: 32,
  },
  descStyle: {
    fontSize: 14,
  },
  cancel: {
    alignItems: 'center',
    marginTop: 40,
  },
  imgStyle: { height: 10, width: 10, tintColor: palette.black },
  CongretsExcitedHeroImage: {
    height: 250,
    width: '90%',
    marginTop: 30,
    resizeMode: 'center',
  },
  buttonContainer: {
    borderRadius: 40,
    paddingVertical: 14,
    paddingHorizontal: 10,
    width: '60%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
})
