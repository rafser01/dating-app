import { View, Image, TouchableOpacity } from 'react-native'
import styled from 'styled-components/native'
import { SCREEN_WIDTH } from '../../constants/layout'
import Text from '../Text'

const IMAGE_SIZE = SCREEN_WIDTH * 0.29

export const UploadImageContainer = styled(View)`
  margin-top: 10px;
  flex-direction: row;
  justify-content: space-between;
  flex-wrap: wrap;
`

export const UploadImageCard = styled(TouchableOpacity)<{
  loaded: boolean
}>`
  margin-top: 11px;
  width: ${IMAGE_SIZE}px;
  height: ${IMAGE_SIZE}px;
  ${({ loaded, theme }) =>
    !loaded && `border: dashed 2px ${theme.colors.divider};`}
  border-radius: 20px;
  align-items: center;
  justify-content: center;
`
export const UploadImageRemoveIcon = styled(Image)`
  width: 12px;
  height: 12px;
`

export const UploadImagePromptContainer = styled.View`
  position: absolute;
  top: 70px;
  left: 5px;
  background-color: #1a1d15d6;
  border-radius: 10px;
  flex-direction: row;
  align-items: center;
`

export const UploadImageAvatar = styled(Image)`
  border-radius: 20px;
  width: 100%;
  height: 100%;
`

export const UploadImageRemoveAvatarContainer = styled(TouchableOpacity)`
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

export const UploadImageRequiredMessage = styled(Text)`
  font-size: 18px;
  line-height: 50px;
  color: ${({ theme }) => theme.colors.paragraph};
  font-size: 16px;
`
