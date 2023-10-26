import { StyleSheet } from 'react-native'
import { palette,typography } from '../../theme'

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
    fontFamily: typography['poppins'],
    color: palette.grey8,
    fontStyle: 'italic',
    fontWeight: '400',
  },
  validPromptTitle: {
    fontFamily: typography['poppins-medium'],
    fontWeight: '400',
    fontSize: 14,
    color: palette.validPromptTitle,
    paddingTop: 10,
    letterSpacing: 0.5,
  },
  promptAnswer: {
    fontFamily: typography['poppins'],
    fontWeight: '400',
    fontSize: 13,
    color: palette.grey8,
    paddingTop: 10,
    letterSpacing: 0.5,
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
      height: 2,
    },
    shadowOpacity: 0.75,
    shadowRadius: 1, 
  },
})
