import styled from 'styled-components/native'
import { palette } from '../../theme/palette'
import { typography } from '../../theme/typography'
import { margin } from '../Margin/Margin'
import { InputProps } from './Input.props'
import { TextInput } from 'react-native'

const Input = styled(TextInput).attrs({
  selectionColor: palette.accent,
})<InputProps>`
  font-family: ${typography['poppins-semibold']};
  font-size: 22px;
  border-bottom-width: 1px;
  border-bottom-color: black;
  padding-bottom: 5px;
  height: 40px;
  ${({ fullWidth }) => fullWidth && `width: 100%;`}
  ${margin}
`

export default Input
