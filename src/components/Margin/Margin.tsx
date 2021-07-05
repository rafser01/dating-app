import styled, { css } from 'styled-components/native'
import { MarginProps } from './Margin.props'

export const margin = css<MarginProps>`
  ${({ mt }) => mt && `margin-top: ${typeof mt === 'string' ? mt : `${mt}px`}`};
  ${({ ml }) =>
    ml && `margin-left: ${typeof ml === 'string' ? ml : `${ml}px`}`};
  ${({ mr }) =>
    mr && `margin-right: ${typeof mr === 'string' ? mr : `${mr}px`}`};
  ${({ mb }) =>
    mb && `margin-bottom: ${typeof mb === 'string' ? mb : `${mb}px`}`};
  ${({ mh }) =>
    mh && `margin-horizontal: ${typeof mh === 'string' ? mh : `${mh}px`};`};
  ${({ mv }) =>
    mv && `margin-vertical: ${typeof mv === 'string' ? mv : `${mv}px`};`};
`

const Margin = styled.View<MarginProps>`
  ${margin}
`

export default Margin
