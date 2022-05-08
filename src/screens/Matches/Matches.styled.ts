import styled from 'styled-components/native'
import { scale } from '../../utils/media'

export const MatchesContainer = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.background};
  margin-bottom: ${scale(80)}px;
`

export const MatchesEmptyContainer = styled.View`
  height: 100%;
  justify-content: center;
`
