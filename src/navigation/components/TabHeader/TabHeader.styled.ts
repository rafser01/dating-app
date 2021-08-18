import styled from 'styled-components/native'
import { Text } from '../../../components'

export const TabHeaderContainer = styled.View`
  background-color: ${({ theme }) => theme.colors.background};
  padding-top: 11%;
`

export const TabHeaderIconContainer = styled.View<{ top: number }>`
  align-self: flex-end;
  position: absolute;
  right: 10px;
  top: ${({ top }) => top * 1}px;
`

export const TabHeaderTitle = styled(Text)`
  font-size: 30px;
  margin-left: 20px;
`
