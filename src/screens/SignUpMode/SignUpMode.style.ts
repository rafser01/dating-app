import styled from 'styled-components/native'
import Text from '../../components/Text'

type CheckedProps = {
  checked: boolean
}

export const SignUpModeContainer = styled.View``

export const SignUpModeSubtitle = styled(Text)`
  color: #414141;
`

export const SignUpModeOptionContainer = styled.View`
  margin-top: 40px;
`

export const SignUpModeOption = styled.TouchableOpacity<CheckedProps>`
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

export const SignUpModeOptionTexts = styled.View`
  flex: 1;
`

export const SignUpModeOptionTitle = styled(Text)<CheckedProps>`
  font-size: 20px;
  line-height: 20px;
  color: ${({ checked, theme }) =>
    checked ? theme.colors.white : theme.colors.bold};
`

export const SignUpModeOptionText = styled(Text)<CheckedProps>`
  color: ${({ checked, theme }) =>
    checked ? theme.colors.white : theme.colors.bold};
`
export const SignUpModeOptionCheck = styled.View<CheckedProps>`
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
