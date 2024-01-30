import styled from 'styled-components/native'
import { margin } from '../Margin/Margin'
import { DividerProps } from './Divider.props'
import { palette } from '../../theme'

const Divider = styled.View<DividerProps>`
  height: ${({ size }) => (size ? `${size}px` : '1px')};
  background-color: ${palette.white5};
  ${margin}
`

export default Divider
