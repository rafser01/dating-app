import styled from 'styled-components/native'
import { scale } from '../../utils/media'

export const MainContainer = styled.ImageBackground`
  flex: 1;
  justify-content: center;
  align-items: center;
`

export const ActivityIndicator = styled.ActivityIndicator`
  margin-top: ${scale(250)}px;
`
