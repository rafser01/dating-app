import styled from 'styled-components/native'
import { Colors, isColor } from '../../theme/palette'

export const TextStyled = styled.Text<{ color: Colors }>`
  color: ${({ color, theme }) =>
    isColor(color) ? theme.colors[color] : color};
`
