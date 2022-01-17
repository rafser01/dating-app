import styled from 'styled-components/native'
import { SCREEN_WIDTH } from '../../constants/layout'

const IMAGE_SIZE = SCREEN_WIDTH * 0.9

export const PhotoCardContainer = styled.View`
  margin-top: 8px;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
`
export const PhotoCardImage = styled.Image`
  width: ${IMAGE_SIZE}px;
  height: ${IMAGE_SIZE}px;
  border-radius: 8px;
`

export const PhotoCardLoader = styled.View`
  position: absolute;
`
