import { TouchableOpacity, View } from 'react-native'
import styled from 'styled-components'
import { SCREEN_HEIGHT } from '../../constants/layout'
import { typography } from '../../theme'
import Input from '../Input/Input'
import Text from '../Text'

export const InputChatContainer = styled(View)`
  border-top-width: 0.8px;
  border-top-color: ${({ theme }) => theme.colors.divider};
  background: white;
  flex-direction: row;
  min-height: 45px;
  max-height: ${SCREEN_HEIGHT * 0.4}px;
  justify-content: center;
  align-items: center;
  padding-horizontal: 20px;
`

export const InputChatFieldContainer = styled(View)`
  width: 85%;
`

export const InputChatField = styled(Input)`
  font-size: 15px;
  font-family: ${typography.helvetica};
  justify-content: center;
  align-items: center;
  border-bottom-color: white;
`

export const InputChatButton = styled(TouchableOpacity)`
  margin-left: 10px;
  justify-content: center;
`

export const InputChatButtonTitle = styled(Text)<{ disabled: boolean }>`
  font-family: ${typography.helvetica};
  font-weight: bold;
  font-size: 15px;
  color: ${({ disabled, theme }) =>
    disabled ? theme.colors.paragraph : theme.colors.primary};
`
