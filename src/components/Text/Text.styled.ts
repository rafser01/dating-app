import styled from 'styled-components/native'
import { Text } from 'react-native-paper'
import { isColor } from '../../theme'
import { TextProps } from './Text.props'

export const TextStyled = styled(Text)<TextProps>`
  color: ${({ color, theme }) => color && isColor(color)? theme.colors[color] : color};
  font-size: ${({ size }) => String(size)}px;
`
