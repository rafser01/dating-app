import { ReactNode } from 'react'
import { ImageSourcePropType, ViewProps } from 'react-native'
import { Colors } from '../../theme'

export interface RoundButtonProps {
  children?: ReactNode
  icon?: string
  iconColor?: string | Colors
  size?: number
  backgroundColor?: Colors | string
  image?: ImageSourcePropType
  shadowBackground?: boolean
}
