import { configureFonts, DefaultTheme } from 'react-native-paper'
import { palette } from './palette'
import { typography } from './typography';

const fontConfig = {
  web: {
    regular: {
      fontFamily: typography.primary,
      fontWeight: 'normal',
    },
    medium: {
      fontFamily: typography.primary,
      fontWeight: '500',
    },
    light: {
      fontFamily: typography.primary,
      fontWeight: '300',
    },
    thin: {
      fontFamily: typography.primary,
      fontWeight: '200',
    },
  },
  ios: {
    regular: {
      fontFamily: typography.primary,
      fontWeight: 'normal',
    },
    medium: {
      fontFamily: typography.primary,
      fontWeight: '500',
    },
    light: {
      fontFamily: typography.primary,
      fontWeight: '300',
    },
    thin: {
      fontFamily: typography.primary,
      fontWeight: '200',
    },
  },
  android: {
    regular: {
      fontFamily: typography.primary,
      fontWeight: 'normal',
    },
    medium: {
      fontFamily: typography.primary,
      fontWeight: '500',
    },
    light: {
      fontFamily: typography.primary,
      fontWeight: '300',
    },
    thin: {
      fontFamily: typography.primary,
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