import { StyleSheet } from 'react-native'
import { palette } from '../../theme'

export const profileAnswerStyle = StyleSheet.create({
  promptTitle: {
    fontWeight: '600',
    fontStyle: 'normal',
    color: palette.black,
    letterSpacing: 0.5,
    fontSize: 15,
  },
  defaultPromptTitle: { fontStyle: 'italic', color: palette.grey },
  promptAnswer: {
    fontSize: 13,
    color: palette.grey,
    paddingTop: 10,
    letterSpacing: 0.5,
  },
  crossIconContainer: { width: 25, height: 25, alignItems: 'flex-end' },
})
