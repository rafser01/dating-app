import { StyleSheet } from 'react-native'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants'
import { palette } from '../../../theme'

export const styles = StyleSheet.create({
  container: {
    height: SCREEN_HEIGHT * 0.25,
    width: SCREEN_WIDTH * 0.8,
    backgroundColor: palette.gradientGray2,
    borderRadius: 10,
    shadowColor: palette.grey,
    shadowOpacity: 0.7,
  },
  modal: { alignItems: 'center', flex: 1 },
  innerContainer: { padding: 20 },
  textContainer: { paddingVertical: 30 },
  pressable: {
    alignItems: 'center',
    backgroundColor: palette.primary,
    padding: 10,
    borderRadius: 10,
  },
  buttonText: { color: palette.white, fontSize: 18 },
})
