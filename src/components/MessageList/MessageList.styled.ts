import styled from 'styled-components/native'
import { Color } from '../../theme/color'

export const MessageListContainer = styled.View`
  flex: 1;
  padding-bottom: 45px;
`

export const DateView = styled.View`
  align-self: center;
  flex-direction: row;
`

export const DayText = styled.Text`
  font-weight: bold;
  color: ${Color.DISABLED_COLOR};
  font-size: 10;
`

export const TimeText = styled.Text`
  font-weight: bold;
  color: ${Color.DISABLED_COLOR};
  font-size: 10;
`
