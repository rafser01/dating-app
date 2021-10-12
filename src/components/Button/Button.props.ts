import { ReactNode } from 'react'
import { TouchableOpacityProps } from 'react-native'
import { Colors } from '../../theme'
import { MarginProps } from '../Margin/Margin.props'
import { TextProps } from '../Text/Text.props'

export type ButtonVariant = 'text' | 'contained'

export type ButtonProps = TouchableOpacityProps & MarginProps & {
  text?: string
  tx?: string
  variant?: ButtonVariant
  textProps?: TextProps
  color?: Colors | string
  children?: ReactNode
  isPrimary?: Boolean
}