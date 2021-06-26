import { DefaultTheme } from 'react-native-paper'
import { palette } from './palette'

const paperTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: palette.primary,
    accent: palette.accent,
  },
}

export default paperTheme