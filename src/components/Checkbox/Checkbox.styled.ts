import styled from 'styled-components'
import { TouchableOpacity, View } from 'react-native'
import Text from '../Text'
import { IS_TINY_SCREEN } from '../../constants/breakpoint'

export const CheckboxContainer = styled(View)`
  margin: ${IS_TINY_SCREEN ? 8 : 12}px 0;
  flex-direction: row;
  align-items: center;
`
export const CheckboxContentContainer = styled(TouchableOpacity)<{
  checked: boolean
}>`
  justify-content: center;
  align-items: center;
  width: ${IS_TINY_SCREEN ? 20 : 32}px;
  height: ${IS_TINY_SCREEN ? 20 : 32}px;
  border-radius: 100px;
  border-width: ${({ checked }) => (checked ? 0 : 1.5)}px;
  background: ${({ theme, checked }) =>
    checked ? theme.colors.primary : theme.colors.white};
  border-color: ${({ theme, checked }) =>
    !checked ? theme.colors.bold : theme.colors.white};
`

export const CheckboxTitle = styled(Text)`
  margin-left: 15px;
  font-size: 18px;
  color: ${({ theme }) => theme.colors.bold};
`
