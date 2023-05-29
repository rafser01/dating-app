import { palette } from './palette'
import { THEME_DARK, THEME_LIGHT, ColorTheme, Palette } from './types'

const lightTheme: Palette = palette
const darkTheme: Palette = palette

export const colorTheme: ColorTheme = {
  [THEME_LIGHT]: lightTheme,
  [THEME_DARK]: darkTheme,
}

// TODO : Move this colors to palette.ts and update its reference everywhere.
export const Color = {
  PURPLE: '#5A3E79',
  WHITE: '#FFFFFF',
  DISABLED_COLOR: '#989898',
  BLACK: '#000000',
}
