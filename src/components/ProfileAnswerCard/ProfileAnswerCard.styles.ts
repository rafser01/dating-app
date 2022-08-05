import styled from 'styled-components/native'
import { typography } from '../../theme/typography'
import { SCREEN_WIDTH } from '../../constants/layout'
import Text from '../Text'
import { theme } from '../../theme'
import { StyleSheet } from 'react-native'

const PADDING_CONTAINER = SCREEN_WIDTH * 0.0625
const QUESTION_FONT_SIZE = SCREEN_WIDTH * 0.0375
const ANSWER_FONT_SIZE = SCREEN_WIDTH * 0.0675 * 1.25
const CONTAINER_WIDTH = SCREEN_WIDTH * 0.9

export const ProfileAnswerCardContainer = styled.View`
  border-radius: 8px;
  background-color: ${({ theme }) => theme.colors.background};
  width: ${CONTAINER_WIDTH}px;
  margin-top: 8px;
  margin-bottom: 8px;
  padding-horizontal: ${PADDING_CONTAINER}px;
  padding-vertical: ${PADDING_CONTAINER * 2}px;
`
export const ProfileAnswerCardQuestion = styled(Text).attrs(() => ({
  size: QUESTION_FONT_SIZE,
}))`
  line-height: ${QUESTION_FONT_SIZE}px;
  font-family: ${typography.alata};
  margin-bottom: ${SCREEN_WIDTH * 0.05}px;
`

export const ProfileAnswerCardLoader = styled.View`
  position: absolute;
`

export const styles = StyleSheet.create({
  answer: {
    fontFamily: typography.times,
    fontSize: ANSWER_FONT_SIZE,
    lineHeight: ANSWER_FONT_SIZE * 1.3,
  },
  shadow: {
    shadowColor: theme.colors.black,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.16,
  },
  elevation: { elevation: 8 },
})
