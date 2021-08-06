import styled from 'styled-components/native'
import { SCREEN_WIDTH, SCREEN_HEIGHT } from '../../../../constants/layout'
import { typography } from '../../../../theme'

export const MessageListContainer = styled.View`
  display: flex;
  height: ${SCREEN_HEIGHT}px;
  padding-bottom: ${SCREEN_HEIGHT * 0.27}px;
  width: ${SCREEN_WIDTH}px;
`
export const MessageListSentText = styled.Text`
  font-family: ${typography.alata};
  color: #c9c9c9;
  font-size: 12px;
  margin-horizontal: 10px;
  margin-bottom: 5px;
`

export const MessageListSentContainer = styled.View`
  display: flex;
  flex-direction: row-reverse;
`
