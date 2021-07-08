import styled from 'styled-components/native'
import { Colors, isColor } from '../../theme'
import { IconButton } from 'react-native-paper'

export const RoundButtonContainer = styled.View<{
  backgroundColor: Colors | string
  size: number
}>`
  background-color: ${({ backgroundColor, theme }) =>
    isColor(backgroundColor) ? theme.colors[backgroundColor] : backgroundColor};
  display: flex;
  justify-content: center;
  align-items: center;
  align-self: flex-start;
  border-radius: 1000px;
`
export const RoundButtonImgContent = styled.View<{
  size: number
}>`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: ${({ size }) => `${size * 0.375}px`};
`
export const RoundButtonImg = styled.Image<{
  size: number
}>`
  width: ${({ size }) => `${size}px`};
  height: ${({ size }) => `${size}px`};
  resize-mode: center;
`
export const RoundButtonIcon = styled(IconButton).attrs(
  ({ theme, icon, color = 'white', size }) => ({
    icon: icon,
    color: isColor(color) ? theme.colors[color] : color,
    size: size,
  })
)<{ icon: string; color: Colors | string; size: number }>`
  padding: 0px;
`
