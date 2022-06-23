import styled from 'styled-components/native'
import { Color } from '../../theme/color'
import { scale } from '../../utils/media'

export const MainContainer = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  background-color: ${Color.PURPLE};
`

export const ActivityIndicator = styled.ActivityIndicator`
  margin-top: ${scale(250)}px;
`
