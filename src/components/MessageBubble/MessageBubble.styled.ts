import styled from 'styled-components/native'
import { palette } from '../../theme'

export const MessageListBubbleLeftTriangle = styled.View`
  position: absolute;
  bottom: -23.9px;
  width: 0;
  height: 0;
  background-color: transparent;
  border-style: solid;
  border-top-width: 30px;
  border-right-width: 10px;
  border-bottom-width: 30px;
  border-left-width: 10px;
  border-top-color: transparent;
  border-right-color: transparent;
  border-left-color: transparent;
  z-index: -10;
  border-bottom-color: #eeeeee;
  left: -30px;
  transform: rotate(-109deg);
  margin-left: 10px;
`

export const MessageListBubbleRightTriangle = styled.View`
  position: absolute;
  bottom: -23.9px;
  width: 0;
  height: 0;
  background-color: transparent;
  border-style: solid;
  border-top-width: 25px;
  border-right-width: 10px;
  border-bottom-width: 25px;
  border-left-width: 10px;
  border-top-color: transparent;
  border-right-color: transparent;
  border-left-color: transparent;
  z-index: -10;
  border-bottom-color: ${palette.accent};
  right: -20px;
  transform: rotate(110deg);
  margin-right: 10px;
`
export const MessageListBubbleContainer = styled.View`
  margin-top: 8px;
`
