import styled from 'styled-components/native'
import { palette } from '../../theme/palette'
import { typography } from '../../theme/typography'
import { margin } from '../Margin/Margin'
import { InputProps } from './Input.props'

const Input = styled.TextInput.attrs({
  selectionColor: palette.accent,
})<InputProps>`
  font-family: ${typography.primary};
  font-size: 24px;
  border-bottom-width: 1px;
  border-bottom-color: black;
  padding-bottom: 5px;
  ${({ fullWidth }) => fullWidth && `width: 100%;`}
  ${margin}
`

export default Input
