import { Platform, StyleSheet } from 'react-native'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants'
import { palette, typography } from '../../theme'

export const styles = StyleSheet.create({
  modal: { alignItems: 'center', flex: 1 },
  container: {
    height: Platform.OS == 'ios' ? SCREEN_HEIGHT * 0.28 : SCREEN_HEIGHT * 0.4,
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
  sub_line: {
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 50,
    paddingHorizontal: 40,
  },
  sub_line_text: {
    fontSize: 14,
    textAlign: 'center',
    fontFamily: typography['poppins-medium'],
  },
  divider: { height: 2, backgroundColor: palette.white, width: '100%' },
  not_now: { padding: 10, justifyContent: 'center', alignContent: 'center' },
  not_now_text: {
    color: palette.grey,
    fontSize: 16,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    marginBottom: 40,
  },
  feedback_input: {
    backgroundColor: palette.grey12,
    height: 60,
    width: '80%',
    borderRadius: 10,
    margin: 10,
    padding: 10,
  },
})
