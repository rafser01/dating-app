import { createBox } from '@shopify/restyle'
import { TRestyleTheme } from '../../theme/restyle/theme'
import { TouchableOpacity, TouchableOpacityProps } from 'react-native'
type TouchableOpacityBoxProps = TRestyleTheme & TouchableOpacityProps

export const ReStylePressAble =
  createBox<TouchableOpacityBoxProps>(TouchableOpacity)
