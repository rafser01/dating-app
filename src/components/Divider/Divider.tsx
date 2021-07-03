import styled from 'styled-components/native'
import { margin } from '../Margin/Margin'
import { DividerProps } from './Divider.props'

const Divider = styled.View<DividerProps>`
  height: ${({ size }) => (size ? `${size}px` : '1px')};
  background-color: ${({ theme }) => theme.colors.divider};
  ${margin}
`

export default Divider
