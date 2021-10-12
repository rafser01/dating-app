import { ReactNode } from 'react'
import { TextProps as RNTextProps } from 'react-native'
import { Colors, Fonts } from '../../theme'

export type TextProps = RNTextProps & {
  children?: ReactNode
  weight?:
    | 'normal'
    | 'bold'
    | '100'
    | '200'
    | '300'
    | '400'
    | '500'
    | '600'
    | '700'
    | '800'
    | '900'
  size?: number
  italic?: boolean
  color?: Colors | string
  align?: 'left' | 'center' | 'right'
  font?: Fonts
  isPrimary?: boolean,
}
