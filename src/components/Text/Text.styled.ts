import styled from 'styled-components/native'
import { Text } from 'react-native-paper'
import { isColor, typography } from '../../theme'
import { TextProps } from './Text.props'

export const TextStyled = styled(Text)<TextProps>`
  color: ${({ color, theme }) =>
    color && isColor(color) ? theme.colors[color] : color};
  font-size: ${({ size }) => String(size)}px;
  font-family: ${({ font }) =>
    font ? `'${typography[font]}'` : typography.alata};
  ${({ italic }) => italic && 'font-style: italic;'}
`
