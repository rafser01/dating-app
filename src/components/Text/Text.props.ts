import { ReactNode } from 'react'
import { TextProps as RNTextProps } from 'react-native'
import { Colors } from '../../theme/palette'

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
  size?: number | string
  color?: Colors | string
  align?: 'left' | 'center' | 'right'
}
