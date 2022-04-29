import { TouchableOpacity, View } from 'react-native'
import styled from 'styled-components'
import { typography } from '../../theme'
import Input from '../Input/Input'
import Text from '../Text'

export const InputChatContainer = styled(View)`
  border-top-width: 0.8px;
  border-top-color: ${({ theme }) => theme.colors.divider};
  background: white;
  padding: 10px;
`

export const InputChatFieldContainer = styled(View)`
  width: 80%;
  margin-right: 10px;
  margin-left: 20px;
`

export const InputChatField = styled(Input)`
  font-size: 15px;
  font-family: ${typography.helvetica};
  border-bottom-color: white;
`

export const InputChatButton = styled(TouchableOpacity)`
  position: absolute;
  top: 15px;
  right: 15px;
`

export const InputChatButtonTitle = styled(Text)<{ disabled: boolean }>`
  font-family: ${typography.helvetica};
  font-weight: bold;
  font-size: 15px;
  color: ${({ disabled, theme }) =>
    disabled ? theme.colors.paragraph : theme.colors.primary};
`
