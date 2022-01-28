import styled from 'styled-components/native'
import { typography } from '../../theme/typography'
import { SCREEN_WIDTH } from '../../constants/layout'
import Text from '../Text'

const PADDING_CONTAINER = SCREEN_WIDTH * 0.0625
const ABOUT_FONT_SIZE = SCREEN_WIDTH * 0.0675 * 0.57
const ANSWER_FONT_SIZE = SCREEN_WIDTH * 0.0675 * 0.69
const CONTAINER_WIDTH = SCREEN_WIDTH * 0.9

// const QUESTION_FONT_SIZE = SCREEN_WIDTH * 0.0375
// const ANSWER_FONT_SIZE = SCREEN_WIDTH * 0.0675

export const ProfileAboutCardContainer = styled.View`
  border-radius: 8px;
  background-color: ${({ theme }) => theme.colors.background};
  width: ${CONTAINER_WIDTH}px;
  margin-top: 8px;
  margin-bottom: 8px;
  padding-horizontal: ${PADDING_CONTAINER}px;
  padding-vertical: ${PADDING_CONTAINER * 0.6}px;
`

export const ProfileAboutContainer = styled.View`
  flex-direction: row
  align-items: center;
`

export const ProfileAboutIcon = styled.Image`
  width: 16px;
  height: 16px;
  margin-right: 10px;
`

export const ProfileAboutCardTitle = styled(Text).attrs(() => ({
  size: ABOUT_FONT_SIZE,
}))``
export const ProfileAboutCardAbout = styled(Text).attrs(() => ({
  size: ANSWER_FONT_SIZE,
}))`
  font-family: ${typography.alata};
  margin-top: 10px;
  line-height: ${ANSWER_FONT_SIZE * 1.5}px;
`
