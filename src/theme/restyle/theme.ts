import { createTheme } from '@shopify/restyle'
import { TextStyle, TouchableOpacityProps } from 'react-native'
import { palette } from '../palette'
import { spacing as CustomizeSpacing } from '../spacing'
import { typography } from '../typography'
type Props = {
  textVariants: {
    title: TextStyle
    defaults: TextStyle
    header: TextStyle
    body: TextStyle
  }
  colors: typeof palette
  spacing: typeof CustomizeSpacing
  textInputVariants: {
    defaults: TextStyle
  }
  buttonContainerVariants: {
    defaults: TouchableOpacityProps
  }
}

export const restyleTheme = createTheme<Props>({
  colors: {
    ...palette,
  },
  spacing: {
    ...CustomizeSpacing,
  },
  textInputVariants: {
    defaults: {
      // padding: 'five',
    },
  },
  buttonContainerVariants: {
    defaults: {},
  },
  textVariants: {
    header: {
      fontWeight: 'bold',
      fontSize: 34,
    },
    body: {
      fontSize: 16,
      lineHeight: 24,
    },
    defaults: {
      fontFamily: typography.poppins,
      // We can define a default text variant here.
    },
    title: {
      fontFamily: 'alata',
      fontSize: 16,
      marginTop: 'large',
      fontWeight: 'bold',
      color: 'paragraph',
    },
  },
})

export type TRestyleTheme = typeof restyleTheme
