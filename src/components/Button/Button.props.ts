import { PressableProps } from 'react-native'
import { Colors } from '../../theme'
import { MarginProps } from '../Margin/Margin.props'
import { TextProps } from '../Text/Text.props'

export type ButtonVariant = 'text' | 'contained'

export type ButtonProps = PressableProps & MarginProps & {
  text?: string
  tx?: string
  variant?: ButtonVariant
  textProps?: TextProps
  color?: Colors | string
}