import styled from 'styled-components/native'
import Text from '../Text'
import { theme } from '../../theme'

export const WorkEducationContainer = styled.TouchableOpacity<{
  valid: boolean
}>`
  position: relative;
  margin: 7px 0px 7px 0px;
  padding: 10px;
  background-color: white;
  border-style: ${({ valid }) => (valid ? 'solid' : 'solid')};
  border-radius: 10px;
  border-width: ${({ valid }) => (valid ? '0.75px' : '2px')};
  border-color: ${({ theme }) => theme.colors.divider};
  min-height: 50px;
`

export const WorkEducationContainerText = styled(Text)<{ valid?: boolean }>`
  font-style: normal;
  color: ${({ valid }) => (valid ? '#000' : theme.colors.disabled)};
  font-size: ${({ valid }) => (valid ? '18px' : '16px')};
`

export const IconRightButton = styled.Image`
  width: 16px;
  height: 16px;
  resize-mode: contain;
`
