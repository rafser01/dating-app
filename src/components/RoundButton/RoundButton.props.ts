import { ReactNode } from 'react'
import { ImageSourcePropType, TouchableOpacityProps } from 'react-native'
import { Colors } from '../../theme'

export interface RoundButtonProps extends TouchableOpacityProps {
  children?: ReactNode
  icon?: string
  iconColor?: string | Colors
  size?: number
  padding?: number
  backgroundColor?: Colors | string
  image?: ImageSourcePropType
  shadowBackground?: boolean
  imageSize?: number
}
