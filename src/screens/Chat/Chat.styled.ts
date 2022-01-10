import styled from 'styled-components/native'

export const ChatContainer = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.background};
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
