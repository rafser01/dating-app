import styled from 'styled-components/native'
import { SCREEN_WIDTH } from '../../constants/layout'

const imageSize = SCREEN_WIDTH - 40

export const PhotoCardContainer = styled.View`
  display: flex;
  align-items: center;
  justify-content: center;
`
export const PhotoCardimage = styled.Image`
  width: ${imageSize}px;
  height: ${imageSize}px;
  border-radius: 8px;
`
