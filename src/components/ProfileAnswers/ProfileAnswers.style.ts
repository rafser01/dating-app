import { StyleSheet } from 'react-native'
import { palette, typography } from '../../theme'
import { SCREEN_WIDTH } from '../../constants'

export const profileAnswerStyle = StyleSheet.create({
  promptTitle: {
    fontFamily: typography['poppins-medium'],
    fontWeight: '600',
    fontStyle: 'italic',
    color: palette.grey8,
    letterSpacing: 0.5,
    fontSize: 15,
  },
  defaultPromptTitle: {
    fontFamily: typography['poppins-medium'],
    color: palette.grey8,
    fontStyle: 'italic',
    fontWeight: '400',
  },
  validPromptTitle: {
    fontFamily: typography['poppins-semibold'],
    fontWeight: '400',

    color: palette.dark,

    letterSpacing: 0.5,
  },
  promptAnswer: {
    fontFamily: typography['poppins'],
    fontSize: 14,
    color: palette.grey8,
    paddingTop: 5,
    letterSpacing: 0.8,
  },
  crossIconContainer: {
    width: 25,
    height: 25,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 25,
    borderColor: palette.white2,
    backgroundColor: palette.white,
    elevation: 4,
    shadowColor: palette.black2,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.75,
    shadowRadius: 1,
  },
  closeIconStyle: { marginRight: -5 },
  container: {},
  categoryGroup: { width: SCREEN_WIDTH, paddingHorizontal: 20 },
  markedQuestionStyle: {
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderColor: palette.grey6,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 26,
  },
  tickIcon: {
    margin: 0,
    left: -5,
    marginRight: -5,
    marginTop: -5,
    marginBottom: -5,
  },
  questionGroup: { flexDirection: 'row', justifyContent: 'space-between' },
})
