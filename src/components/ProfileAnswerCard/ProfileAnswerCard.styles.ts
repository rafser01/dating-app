import styled from 'styled-components/native'
import { Platform } from 'react-native'
import { typography } from '../../theme/typography'
import { SCREEN_WIDTH } from '../../constants/layout'
import Text from '../Text'

const PADDING_CONTAINER = SCREEN_WIDTH * 0.0625
const QUESTION_FONT_SIZE = SCREEN_WIDTH * 0.0375
const ANSWER_FONT_SIZE = SCREEN_WIDTH * 0.0675

export const ProfileAnswerCardContainer = styled.View`
  border-radius: 8px;
  background-color: ${({ theme }) => theme.colors.background};
  padding-horizontal: ${PADDING_CONTAINER}px;
  padding-vertical: ${PADDING_CONTAINER * 2}px;

  ${() =>
    Platform.OS === 'ios'
      ? `
        shadowColor: '#000',
        shadowRadius: 2,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.16,
    `
      : `
        elevation: 8;
    `}
`
export const ProfileAnswerCardQuestion = styled(Text).attrs(() => ({
  size: QUESTION_FONT_SIZE,
}))`
  line-height: ${QUESTION_FONT_SIZE}px;
  font-family: ${typography.primary};
  margin-bottom: ${SCREEN_WIDTH * 0.05}px;
`
export const ProfileAnswerCardAnswer = styled(Text).attrs(() => ({
  size: ANSWER_FONT_SIZE,
}))`
  font-family: ${typography.secondary};
  line-height: ${ANSWER_FONT_SIZE}px;
`
