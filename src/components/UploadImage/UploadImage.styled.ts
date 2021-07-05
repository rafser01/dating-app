import { View, Image, TouchableOpacity, Text } from 'react-native'
import styled from 'styled-components/native'

export const UploadImageContainer = styled(View)`
  width: 100%;
  margin-top: 10px;
  flex-direction: row;
  justify-content: space-between;
  flex-wrap: wrap;
`
export const UploadImageCard = styled(TouchableOpacity)<{
  loaded: boolean
}>`
  margin-top: 15px;
  width: 120px;
  height: 120px;
  ${({ loaded, theme }) =>
    !loaded && `border: dashed 2px ${theme.colors.disabled};`}
  border-radius: 20px;
  align-items: center;
  justify-content: center;
`
export const UploadImageIcon = styled(Image)`
  width: 50px;
  height: 50px;
`
export const UploadImageRemoveIcon = styled(Image)`
  width: 12px;
  height: 12px;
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
  color: #767676;
`
