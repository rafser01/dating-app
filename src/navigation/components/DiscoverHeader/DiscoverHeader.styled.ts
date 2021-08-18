import styled from 'styled-components/native'
import { Text } from '../../../components'
import { SCREEN_WIDTH } from '../../../constants/layout'

export const DiscoverHeaderContainer = styled.View<{ scrolled: boolean }>`
  background-color: ${({ theme }) => theme.colors.background};
  padding-top: 11%;
  ${({ scrolled }) =>
    scrolled &&
    `
  flex-direction: row;
  padding-horizontal: ${SCREEN_WIDTH * 0.035}px;
  `}
`

export const DiscoverHeaderIconContainer = styled.View<{ top: number }>`
  align-self: flex-end;
  position: absolute;
  right: 10px;
  top: ${({ top }) => top * 1}px;
`

export const DiscoverHeaderTitle = styled(Text)`
  font-size: 30px;
  margin-left: 20px;
`

export const DiscoverHeaderTitleContainer = styled.View`
  width: 100%;
  justify-content: center;
  align-items: center;
`
export const DiscoverHeaderTitleName = styled(Text)`
  font-size: 20px;
`
