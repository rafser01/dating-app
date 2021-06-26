import { palette } from './palette'
import { THEME_DARK, THEME_LIGHT, ColorTheme, Palette } from './types'

const lightTheme: Palette = palette
const darkTheme: Palette = palette

export const colors: ColorTheme = {
  [THEME_LIGHT]: lightTheme,
  [THEME_DARK]: darkTheme,
}
