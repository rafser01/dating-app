import styled from 'styled-components/native'
import { typography } from '../../theme/typography'
import { SCREEN_WIDTH, SCREEN_HEIGHT } from '../../constants/layout'
import { palette } from '../../theme'
import { StyleSheet } from 'react-native'
import { IS_BIG_SCREEN, IS_IOS } from '../../constants/breakpoint'

const PADDING_CONTAINER = SCREEN_WIDTH * 0.0625
const PADDING_VERTICLE_CONTAINER = SCREEN_HEIGHT * 0.06
const ANSWER_FONT_SIZE = SCREEN_WIDTH * 0.0725

export const ProfileAnswerCardLoader = styled.View`
  position: absolute;
`

export const styles = StyleSheet.create({
  paddingContainer: {
    paddingHorizontal: PADDING_CONTAINER,
    paddingVertical: PADDING_VERTICLE_CONTAINER,
  },
  answer: {
    paddingTop: SCREEN_HEIGHT * 0.025,
    paddingBottom: SCREEN_HEIGHT * 0.015,
    fontFamily: IS_IOS
      ? typography.sourceSerif4
      : typography['SourceSerif4_18pt-SemiBold'],
    fontSize: ANSWER_FONT_SIZE,
    color: palette.dark,
    lineHeight: ANSWER_FONT_SIZE * 1.25,
    letterSpacing: 0.1,
    fontWeight: IS_IOS ? '600' : '100',
  },
  question: {
    paddingTop: SCREEN_HEIGHT * 0.006,
    fontFamily: IS_IOS ? typography['poppins-semibold'] : typography['poppins'],
    fontWeight: IS_IOS ? 'normal' : '700',
    fontSize: IS_BIG_SCREEN ? 15 : 14,
    color: palette.dark,
  },
  shadow: {
    shadowColor: palette.black,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.16,
  },
  elevation: { elevation: 8 },
})
