import { View, Image, TouchableOpacity } from 'react-native'
import styled from 'styled-components'
import { SCREEN_HEIGHT } from '../../constants/layout'
import Text from '../Text'

export const LikeCardContainer = styled(TouchableOpacity)`
  margin: 2% 0;
  width: 48%;
  height: ${SCREEN_HEIGHT * 0.32}px;
`

export const LikeCardNameContainer = styled(View)`
  border: 1px solid ${({ theme }) => theme.colors.divider};
  justify-content: center;
  height: 25%;
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
`
export const LikeCardName = styled(Text)`
  margin-left: 10px;
  font-size: 18px;
`
export const LikeCardImageContainer = styled(View)<{ haveImage: boolean }>`
  height: 75%;
  justify-content: center;
  align-items: center;
  ${({ haveImage, theme }) =>
    !haveImage &&
    `
  border: 1px solid ${theme.colors.divider};
  border-bottom-left-radius: 10px;
  border-bottom-right-radius: 10px;
  `}
`

export const LikeCardImage = styled(Image)`
  resize-mode: cover;
  height: 100%;
  width: 100%;

  border-bottom-left-radius: 10px;
  border-bottom-right-radius: 10px;
`

export const LikeCardLoader = styled(View)`
  position: absolute;
`
