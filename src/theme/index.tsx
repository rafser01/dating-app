export * from './types'
import { colorTheme } from './color'
import React, { FC } from 'react'
import { typography } from './typography'
import { Theme, ThemeUpdate, THEME_DARK, THEME_LIGHT } from './types'
import { ThemeProvider as StyledProvider } from 'styled-components'
import { spacing } from './spacing'
export * from './types'
export * from './palette'
export * from './typography'
export * from './paper-theme'

export const theme: Theme = {
  colors: colorTheme.THEME_LIGHT,
  colorTheme: colorTheme,
  typography,
  spacing,
}

export const changeTheme: ThemeUpdate = ({ colors, colorTheme, ...rest }) => ({
  ...rest,
  colorTheme,
  colors: colorTheme[THEME_DARK] === colors ? colorTheme[THEME_LIGHT] : colors,
})

export const ThemeProvider: FC = ({ children }) => (
  <StyledProvider theme={theme}>
    <StyledProvider theme={changeTheme}>{children}</StyledProvider>
  </StyledProvider>
)
