import {
  TextInputProps as NativeProps,
  TextInput,
  ViewStyle,
} from 'react-native'
import {
  BackgroundColorProps,
  SpacingProps,
  VariantProps,
  backgroundColor,
  createRestyleComponent,
  createText,
  createVariant,
  spacing,
} from '@shopify/restyle'
import { TRestyleTheme } from '../../theme/restyle/theme'

export const RestyleText = createText<TRestyleTheme>()

type TextInputProps = SpacingProps<TRestyleTheme> &
  VariantProps<TRestyleTheme, 'textInputVariants'> &
  BackgroundColorProps<TRestyleTheme> &
  NativeProps &
  ViewStyle
export const ReStyleTextInput = createRestyleComponent<
  TextInputProps,
  TRestyleTheme
>(
  [spacing, backgroundColor, createVariant({ themeKey: 'textInputVariants' })],
  TextInput
)
