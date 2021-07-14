import { configureFonts, DefaultTheme } from 'react-native-paper'
import { palette } from './palette'
import { typography } from './typography';

const fontConfig = {
  web: {
    regular: {
      fontFamily: typography.alata,
      fontWeight: 'normal',
    },
    medium: {
      fontFamily: typography.alata,
      fontWeight: '500',
    },
    light: {
      fontFamily: typography.alata,
      fontWeight: '300',
    },
    thin: {
      fontFamily: typography.alata,
      fontWeight: '200',
    },
  },
  ios: {
    regular: {
      fontFamily: typography.alata,
      fontWeight: 'normal',
    },
    medium: {
      fontFamily: typography.alata,
      fontWeight: '500',
    },
    light: {
      fontFamily: typography.alata,
      fontWeight: '300',
    },
    thin: {
      fontFamily: typography.alata,
      fontWeight: '200',
    },
  },
  android: {
    regular: {
      fontFamily: typography.alata,
      fontWeight: 'normal',
    },
    medium: {
      fontFamily: typography.alata,
      fontWeight: '500',
    },
    light: {
      fontFamily: typography.alata,
      fontWeight: '300',
    },
    thin: {
      fontFamily: typography.alata,
      fontWeight: '200',
    },
  }
};

const paperTheme = {
  ...DefaultTheme,
  fonts: configureFonts(fontConfig as any), // eslint-disable-line @typescript-eslint/no-explicit-any
  colors: {
    ...DefaultTheme.colors,
    primary: palette.primary,
    accent: palette.accent,
  },
}

export default paperTheme