import { ReactNode } from 'react'
import { TouchableOpacityProps } from 'react-native'
import { TxKeyPath } from '../../i18n/i18n'
import { Colors } from '../../theme'
import { MarginProps } from '../Margin/Margin.props'
import { TextProps } from '../Text/Text.props'

export type ButtonVariant = 'text' | 'contained'

export type ButtonProps = TouchableOpacityProps &
  MarginProps & {
    text?: string
    tx?: TxKeyPath
    variant?: ButtonVariant
    textProps?: TextProps
    color?: Colors | string
    children?: ReactNode
  }
