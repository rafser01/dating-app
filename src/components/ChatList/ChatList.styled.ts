import styled from 'styled-components/native'
import { TouchableOpacity, View } from 'react-native'
import Text from '../Text'

export const ChatListContainer = styled(TouchableOpacity)`
  flex-direction: row;
  margin-left: 15px;
  margin-top: 15px;
`

export const ChatListTextContainer = styled(View)`
  flex-direction: column;
  margin-left: 15px;
`

export const ChatListTitle = styled(Text)<{ read: boolean }>`
  font-size: ${({ read }) => (read ? 18 : 20)}px;
`

export const ChatListMessage = styled(Text)<{ read: boolean }>`
  margin-top: 5px;
  color: ${({ read, theme }) =>
    read ? theme.colors.paragraph : theme.colors.font};
`
