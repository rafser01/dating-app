import {
    TextInputProps as NativeProps,
    TouchableOpacity,
    TouchableOpacityProps,
  } from 'react-native'
  import {
    BackgroundColorProps,
    SpacingProps,
    VariantProps,
    backgroundColor,
    createRestyleComponent,
    createVariant,
    spacing,
  } from '@shopify/restyle'
  import { TRestyleTheme } from '../../theme/restyle/theme'


  type TextInputProps = SpacingProps<TRestyleTheme> &
  VariantProps<TRestyleTheme, 'buttonContainerVariants'> &
  BackgroundColorProps<TRestyleTheme> &
  NativeProps &
  TouchableOpacityProps
export const ReStyleButtonContainer = createRestyleComponent<
  TextInputProps,
  TRestyleTheme
>(
  [spacing, backgroundColor, createVariant({ themeKey: 'buttonContainerVariants' })],
  TouchableOpacity
)