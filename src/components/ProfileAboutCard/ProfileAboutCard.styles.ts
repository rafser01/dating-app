import styled from 'styled-components/native'
import { typography } from '../../theme/typography'
import { SCREEN_WIDTH } from '../../constants/layout'
import Text from '../Text'
import { StyleSheet } from 'react-native'
import { theme } from '../../theme'

const PADDING_CONTAINER = SCREEN_WIDTH * 0.0625
const ABOUT_FONT_SIZE = SCREEN_WIDTH * 0.0675 * 0.57
const ANSWER_FONT_SIZE = SCREEN_WIDTH * 0.0675 * 0.69
const CONTAINER_WIDTH = SCREEN_WIDTH * 0.9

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

export const styles = StyleSheet.create({
  body: {
    fontSize: ANSWER_FONT_SIZE,
    fontFamily: typography.times,
    marginTop: 10,
    lineHeight: ANSWER_FONT_SIZE * 1.5,
  },
  shadow: {
    shadowColor: theme.colors.black,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.16,
  },
  elevation: { elevation: 8 },
})
