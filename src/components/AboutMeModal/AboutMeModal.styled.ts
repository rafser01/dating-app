import styled from 'styled-components/native'
import Text from '../Text'
import { theme } from '../../theme'

export const AboutMeContainer = styled.TouchableOpacity<{ valid: boolean }>`
  position: relative;
  margin: 7px 0px 7px 0px;
  padding: 10px;
  background-color: white;
  border-style: ${({ valid }) => (valid ? 'solid' : 'solid')};
  border-radius: 10px;
  border-width: ${({ valid }) => (valid ? '0.75px' : '2px')};
  border-color: ${({ theme }) => theme.colors.divider};
  min-height: 90px;
`

export const AboutMeContainerText = styled(Text)<{ valid?: boolean }>`
  font-style: normal;
  color: ${({ valid }) => (valid ? '#000' : theme.colors.disabled)};
  font-size: ${({ valid }) => (valid ? '18px' : '17px')};
`
