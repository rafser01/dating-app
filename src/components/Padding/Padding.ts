import styled, { css } from 'styled-components/native'
import { PaddingProps } from './Padding.props'

export const padding = css<PaddingProps>`
  ${({ pt }) =>
    pt && `padding-top: ${typeof pt === 'string' ? pt : `${pt}px`}`};
  ${({ pl }) =>
    pl && `padding-left: ${typeof pl === 'string' ? pl : `${pl}px`}`};
  ${({ pr }) =>
    pr && `padding-right: ${typeof pr === 'string' ? pr : `${pr}px`}`};
  ${({ pb }) =>
    pb && `padding-bottom: ${typeof pb === 'string' ? pb : `${pb}px`}`};
  ${({ ph }) =>
    ph && `padding-horizontal: ${typeof ph === 'string' ? ph : `${ph}px`};`};
  ${({ pv }) =>
    pv && `padding-vertical: ${typeof pv === 'string' ? pv : `${pv}px`};`};
`

const Padding = styled.View<PaddingProps>`
  ${padding}
`

export default Padding
