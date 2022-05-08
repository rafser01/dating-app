import styled from 'styled-components/native'
import { TouchableOpacity, View } from 'react-native'
import Text from '../Text'
import { SCREEN_WIDTH } from '../../constants/layout'
import { scale } from '../../utils/media'

export const ChatItemContainer = styled(TouchableOpacity)`
  flex-direction: row;
  padding-horizontal: 15px;
  margin-top: 15px;
  width: ${SCREEN_WIDTH}px;
`

export const ChatItemTextContainer = styled(View)`
  flex-direction: column;
  margin-left: 15px;
  width: ${SCREEN_WIDTH - 120}px;
`

export const ChatItemTitle = styled(Text)<{ read: boolean }>`
  font-size: ${({ read }) => (read ? 20 : 20)}px;
`

export const ChatItemMessage = styled(Text)<{ read: boolean }>`
  margin-top: 5px;
  color: ${({ read, theme }) =>
    read ? theme.colors.paragraph : theme.colors.font};
  font-size: ${({ read }) => (read ? 16 : 16)}px;
  font-weight: ${({ read }) => (read ? 'normal' : '900')};
`
export const ChatAvatartContainer = styled.View`
  width: ${scale(64)}px;
  height: ${scale(64)}px;
  border-radius: ${scale(32)}px;
  background-color: #cecece80;
  justify-content: center;
  align-items: center;
`
export const ChatName = styled(Text)`
  font-size: ${scale(20)}px;
`
