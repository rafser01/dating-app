import styled from 'styled-components/native'
import { SCREEN_WIDTH, SCREEN_HEIGHT } from '../../constants/layout'

export const MessageListContainer = styled.View`
  display: flex;
  height: ${SCREEN_HEIGHT}px;
  padding-bottom: ${SCREEN_HEIGHT * 0.27}px;
  width: ${SCREEN_WIDTH}px;
`
export const ChatSendButton = styled.TouchableOpacity`
  height: 100%;
  justify-content: center;
  margin-right: 15px;
`
export const ChatSendButtonText = styled.Text<{ text?: string }>`
  margin-top: 6px;
  color: ${({ theme, text }) =>
    !text || text === '' ? theme.colors.paragraph : theme.colors.primary};
  font-weight: bold;
`
