import { Image, TouchableOpacity } from 'react-native'
import styled from 'styled-components/native'
import { SCREEN_WIDTH } from '../../constants/layout'

const IMAGE_SIZE = SCREEN_WIDTH * 0.27

export const ImageCardContainer = styled(TouchableOpacity)<{
  loaded: boolean
}>`
  margin-top: 11px;
  width: ${IMAGE_SIZE}px;
  height: ${IMAGE_SIZE}px;
  ${({ loaded, theme }) =>
    !loaded &&
    `border: 0.6px ${theme.colors.disabled}; background-color: white;`}
  border-radius: 10px;
  align-items: center;
  justify-content: center;
`

export const ImageCardPrompt = styled.View`
  position: absolute;
  bottom: 5px;
  left: 5px;
  background-color: #1a1d15d6;
  border-radius: 25px;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  padding-right: 10px;
  padding-left: 2.5px;
`

export const ImageCardAvatar = styled(Image)`
  border-radius: 10px;
  width: 100%;
  height: 100%;
`

export const ImageCardRemoveIcon = styled(TouchableOpacity)`
  position: absolute;
  width: 30px;
  height: 30px;
  top: -10px;
  right: -5px;
  border-radius: 100px;
  background: white;
  align-items: center;
  justify-content: center;
`

export const ImageCardLoader = styled.View`
  position: absolute;
`
