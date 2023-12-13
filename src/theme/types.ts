import { spacing } from './spacing'

export const THEME_LIGHT = 'THEME_LIGHT'
export const THEME_DARK = 'THEME_DARK'

export type ThemeLight = 'THEME_LIGHT'
export type ThemeDark = 'THEME_DARK'
export type Themes = ThemeLight | ThemeDark

const COLORS = [
  'primary',
  'accent',
  'activeLink',
  'divider',
  'error',
  'background',
  'backgroundGray',
  'font',
  'paragraph',
  'disabled',
  'bold',
  'white',
]
export type Colors = typeof COLORS[number]
export function isColor(key: string): key is Colors {
  return COLORS.includes(key as Colors)
}

export type Fonts =
  | 'alata'
  | 'aclonica'
  | 'nats'
  | 'system'
  | 'helvetica'
  | 'helveticaBold'
  | 'helveticaItalic'
  | 'times'
  | 'timesBold'
  | 'sourceSerif4'
  | 'poppins'
  | 'poppins-medium'
  | 'poppins-semibold'
  | 'poppins-bold'
  | 'SourceSerif4_36pt-Bold'
  | 'SourceSerif4_18pt-Bold'
  | 'poppins-bold'
  | 'SourceSerif4_18pt-SemiBold'
  | 'SourceSerif4-Semibold'
  | 'TiemposHeadline-Regular'
  | 'TiemposHeadline-Semibold'
  | 'TiemposHeadline-Medium'
  | 'TiemposHeadline-Bold'
  | 'Goulong'
  | 'GoulongBold'

export type Palette = Record<Colors, string>

export type ColorTheme = {
  [THEME_LIGHT]: Palette
  [THEME_DARK]: Palette
}

export type Theme = {
  colors: Palette
  colorTheme: ColorTheme
  typography: Record<string, unknown>
  spacing: typeof spacing
}

export type ThemeUpdate = (theme: Theme) => Theme

export type ThemeProp = {
  theme: Theme
}

// Global
declare module 'styled-components' {
  export interface DefaultTheme extends Theme {}
}
