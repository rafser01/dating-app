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
  PURPLE: '#6A41ED',
  WHITE: '#FFFFFF',
  DISABLED_COLOR: '#989898',
}
