import styled from 'styled-components'
import { Text, TouchableOpacity } from 'react-native'

export const ChatSendButton = styled(TouchableOpacity)`
  margin-bottom: 15px;
  margin-right: 10px;
`
export const ChatSendButtonText = styled(Text)<{ text?: string }>`
  color: ${({ theme, text }) =>
    !text || text === '' ? theme.colors.paragraph : theme.colors.primary};
  font-weight: bold;
`
