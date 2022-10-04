import { Platform, StyleSheet } from 'react-native'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants'
import { palette } from '../../theme'

export const styles = StyleSheet.create({
  modal: { alignItems: 'center', flex: 1 },
  container: {
    height: Platform.OS == 'ios' ? SCREEN_HEIGHT * 0.28 : SCREEN_HEIGHT * 0.35,
    width: SCREEN_WIDTH * 0.8,
    backgroundColor: palette.gradientGray2,
    borderRadius: 10,
    shadowColor: palette.grey,
    shadowOpacity: 0.7,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: { padding: 10, marginBottom: 10 },
  header_text: { fontWeight: '600', fontSize: 20 },
  sub_line: { padding: 20, justifyContent: 'center', alignItems: 'center' },
  sub_line_text: { color: palette.grey, fontWeight: '600', fontSize: 16 },
  divider: { height: 2, backgroundColor: palette.white, width: '100%' },
  not_now: { padding: 10, justifyContent: 'center', alignContent: 'center' },
  not_now_text: {
    color: palette.grey,
    fontSize: 16,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  feedback_input: {
    backgroundColor: palette.white,
    height: 60,
    width: '80%',
    borderRadius: 10,
    margin: 10,
    padding: 10,
  },
})
