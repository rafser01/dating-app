import styled from 'styled-components/native'
import { typography } from '../../theme/typography'
import { SCREEN_WIDTH } from '../../constants/layout'
import Text from '../Text'

const PADDING_CONTAINER = SCREEN_WIDTH * 0.0625
const ABOUT_FONT_SIZE = SCREEN_WIDTH * 0.0375
const CONTAINER_WIDTH = SCREEN_WIDTH * 0.9

export const ProfileAboutCardContainer = styled.View`
  border-radius: 8px;
  background-color: ${({ theme }) => theme.colors.background};
  width: ${CONTAINER_WIDTH}px;
  margin-top: 8px;
  margin-bottom: 8px;
  padding-horizontal: ${PADDING_CONTAINER}px;
  padding-vertical: ${PADDING_CONTAINER * 0.5}px;
`

export const ProfileAboutCardTitle = styled(Text)`
  font-size: 25px;
  margin-bottom: 20px;
`

export const ProfileAboutCardAbout = styled(Text).attrs(() => ({
  size: ABOUT_FONT_SIZE,
}))`
  font-family: ${typography.alata};
  font-size: 25px;
  margin-vertical: 20px;
  margin-bottom: 50px;
`
