import { StyleProp, ImageStyle, ViewStyle } from 'react-native'

export type ImageProps = {
  url: string | undefined | null
  style: StyleProp<ImageStyle>
  loaderStyle?: StyleProp<ViewStyle>
  onLoadEnd?: () => void
  onLoadStart?: () => void
}
