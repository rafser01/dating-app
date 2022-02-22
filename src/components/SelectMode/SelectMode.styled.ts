import styled from 'styled-components/native'
import { IS_TINY_SCREEN } from '../../constants/breakpoint'
import Text from '../Text'

type CheckedProps = {
  checked: boolean
}

export const SelectModeContainer = styled.View``

export const SelectModeSubtitle = styled(Text)`
  color: #414141;
  margin-top: ${() => (!IS_TINY_SCREEN ? -50 : -10)}px;
`

export const SelectModeOptionContainer = styled.View`
  margin-top: 40px;
`

export const SelectModeOption = styled.TouchableOpacity<CheckedProps>`
  background: ${({ checked, theme }) =>
    checked ? theme.colors.primary : theme.colors.divider};
  margin: 10px 0px;
  border-radius: 10px;
  padding-left: 15px;
  flex-direction: row;
  align-items: center;
  padding-top: 20px;
  padding-bottom: 20px;
`

export const SelectModeOptionTexts = styled.View`
  flex: 1;
`

export const SelectModeOptionTitle = styled(Text)<CheckedProps>`
  font-size: 20px;
  line-height: 20px;
  color: ${({ checked, theme }) =>
    checked ? theme.colors.white : theme.colors.bold};
`

export const SelectModeOptionText = styled(Text)<CheckedProps>`
  color: ${({ checked, theme }) =>
    checked ? theme.colors.white : theme.colors.bold};
`
export const SelectModeOptionCheck = styled.View<CheckedProps>`
  background-color: ${({ checked, theme }) =>
    checked ? theme.colors.white : 'transparent'};
  border-color: ${({ checked, theme }) =>
    checked ? theme.colors.primary : '#D5D5D5'};
  border-width: 2px;
  border-radius: 20px;
  justify-content: center;
  align-items: center;
  margin-right: 10px;
  width: 37.5px;
  height: 37.5px;
`

export const SelectModeOptionCheckIcon = styled.Image`
  width: 20px;
  height: 20px;
`
