import { View } from 'react-native'
import styled from 'styled-components/native'
import { SCREEN_HEIGHT } from '../../constants/layout'
import Text from '../Text'
import { BlurView } from 'expo-blur'
import FastImage from 'react-native-fast-image'

export const LikeCardContainer = styled.TouchableOpacity`
  width: 48%;
  margin-right: 10px;
  border: 1px solid ${({ theme }) => theme.colors.divider};
  border-radius: 10px;
  margin-top: 10px;
  margin-bottom: 10px;
`
export const LikeCardDivider = styled.View`
  height: 1px;
  border: 1px solid ${({ theme }) => theme.colors.divider};
`
export const LikeCardNameContainer = styled.View`
  justify-content: center;
`
export const LikeComment = styled(Text)`
  margin-left: 10px;
  font-size: 14px;
  font-style: italic;
  color: gray;
  padding-vertical: 10px;
`
export const LikeCardName = styled(Text)`
  margin-left: 10px;
  font-size: 18px;
  padding-vertical: 10px;
`

export const LikeCardImageContainer = styled(View)<{ haveImage: boolean }>`
  height: ${SCREEN_HEIGHT * 0.29}px;
  justify-content: center;
  align-items: center;
`

export const LikeCardImage = styled(FastImage)`
  resize - mode: cover;

`

export const LikeCardLoader = styled(View)`
  position: absolute;
`

export const PhotoBlurContainer = styled(BlurView).attrs(() => ({
  intensity: 290,
  BlurTint: 'dark',
  borderRadius: 8,
  overflow: 'hidden',
}))`
  position: absolute;
`
