import styled from 'styled-components/native'
import { Platform } from 'react-native'
import { typography } from '../../theme/typography'
import { SCREEN_WIDTH } from '../../constants/layout'

const paddingContainer = SCREEN_WIDTH * 0.0625
const questionFontSize = SCREEN_WIDTH * 0.0375
const answerFontSize = SCREEN_WIDTH * 0.0675

export const ProfileAnswerCardContainer = styled.View`
  border-radius: 8px;
  background-color: ${({ theme }) => theme.colors.background};
  padding-horizontal: ${paddingContainer}px;
  padding-vertical: ${paddingContainer * 2}px;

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
export const ProfileAnswerCardQuestion = styled.Text`
  font-size: ${questionFontSize}px;
  font-size: ${questionFontSize}px;
  font-family: ${typography.primary};
  margin-bottom: ${SCREEN_WIDTH * 0.05}px;
`
export const ProfileAnswerCardAnswer = styled.Text`
  font-family: ${typography.secondary};
  font-size: ${answerFontSize}px;
  font-size: ${answerFontSize}px;
`
