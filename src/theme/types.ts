import { palette } from "./palette"

export const THEME_LIGHT = 'THEME_LIGHT'
export const THEME_DARK = 'THEME_DARK'

export type ThemeLight = 'THEME_LIGHT'
export type ThemeDark = 'THEME_DARK'
export type Themes = ThemeLight | ThemeDark

export type Palette = typeof palette

export type Colors = 'primary' | 'accent'

export type ColorTheme = {
  [THEME_LIGHT]: Palette
  [THEME_DARK]: Palette
}

export type Theme = {
  colors: Palette
  colorTheme: ColorTheme
  typography: Record<string, unknown>
}

export type ThemeUpdate = (theme: Theme) => Theme

export type ThemeProp = {
  theme: Theme
}

// Global
declare module 'styled-components' {
  export interface DefaultTheme extends Theme {}
}
