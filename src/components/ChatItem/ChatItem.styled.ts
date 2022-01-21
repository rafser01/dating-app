import styled from 'styled-components/native'
import { TouchableOpacity, View } from 'react-native'
import Text from '../Text'

export const ChatItemContainer = styled(TouchableOpacity)`
  flex-direction: row;
  margin-left: 15px;
  margin-top: 15px;
`

export const ChatItemTextContainer = styled(View)`
  flex-direction: column;
  margin-left: 15px;
`

export const ChatItemTitle = styled(Text)<{ read: boolean }>`
  font-size: ${({ read }) => (read ? 18 : 22)}px;
`

export const ChatItemMessage = styled(Text)<{ read: boolean }>`
  font-family: HelveticaNeue-Bold;
  margin-top: 5px;
  color: ${({ read, theme }) =>
    read ? theme.colors.paragraph : theme.colors.font};
  font-size: ${({ read }) => (read ? 14 : 18)}px;
  font-weight: ${({ read }) => (read ? 'normal' : '900')};
`
