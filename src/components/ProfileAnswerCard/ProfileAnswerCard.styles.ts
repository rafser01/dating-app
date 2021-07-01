import styled from 'styled-components/native'
import { Platform } from 'react-native'
import { typography } from '../../theme/typography'
import { SCREEN_WIDTH } from '../../constants/layout'

export const ProfileAnswerCardContainer = styled.View`
  border-radius: 8px;
  background-color: ${({ theme }) => theme.colors.background};
  padding-horizontal: ${SCREEN_WIDTH * 0.06}px;
  padding-vertical: ${SCREEN_WIDTH * 0.125}px;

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
  font-size: ${SCREEN_WIDTH * 0.0375}px;
  font-size: ${SCREEN_WIDTH * 0.0375}px;
  font-family: ${typography.primary};
  margin-bottom: ${SCREEN_WIDTH * 0.05}px;
`
export const ProfileAnswerCardAnswer = styled.Text`
  font-family: ${typography.secondary};
  font-size: ${SCREEN_WIDTH * 0.0675}px;
  font-size: ${SCREEN_WIDTH * 0.0675}px;
`
