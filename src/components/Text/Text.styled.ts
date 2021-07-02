import styled from 'styled-components/native'
import { Text } from 'react-native-paper'
import { Colors, isColor } from '../../theme'

export const TextStyled = styled(Text)<{ color: Colors | string }>`
  color: ${({ color, theme }) => isColor(color)? theme.colors[color] : color};
`
