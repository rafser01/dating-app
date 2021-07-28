import { TouchableOpacity, View } from 'react-native'
import styled from 'styled-components'
import { typography } from '../../theme'
import Input from '../Input/Input'
import Text from '../Text'

export const InputChatContainer = styled(View)`
  border-top-width: 0.8px;
  border-top-color: ${({ theme }) => theme.colors.divider};
  background: white;
  flex-direction: row;
  height: 50px;
  justify-content: center;
  align-items: center;
  padding-horizontal: 20px;
`

export const InputChatFieldContainer = styled(View)`
  margin-top: 10px;
  width: 85%;
`
export const InputChatField = styled(Input)`
  font-size: 15px;
  height: 100%;
  font-family: ${typography.helvetica};
  border-bottom-color: white;
  justify-content: center;
  align-items: center;
`

export const InputChatButton = styled(TouchableOpacity)`
  height: 100%;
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
