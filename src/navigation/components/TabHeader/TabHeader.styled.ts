import { Text } from 'react-native-paper'
import styled from 'styled-components/native'
import { SCREEN_WIDTH, SCREEN_HEIGHT } from '../../../constants/layout'

export const TabHeaderContainer = styled.View`
  background-color: ${({ theme }) => theme.colors.background};
  padding-horizontal: ${SCREEN_WIDTH * 0.035}px;
  display: flex;
  width: ${SCREEN_WIDTH}px;
  flex-direction: row;
  align-items: flex-end;
  justify-content: center;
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
