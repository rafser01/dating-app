import { ImageStyle } from 'react-native'

export interface PhotoCardProps {
  imageUrl: string
  imageStyle?: ImageStyle
  isAnimate?: boolean
  onLoadEnd?: () => void
  hasImageLoader?: boolean
}
