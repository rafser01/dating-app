import styled from 'styled-components/native'
import { Colors, isColor } from '../../theme'
import { IconButton } from 'react-native-paper'

export const RoundButtonContainer = styled.TouchableOpacity<{
  backgroundColor: Colors | string
  size: number
  shadowBackground: boolean
}>`
  background-color: ${({ backgroundColor, theme }) =>
    isColor(backgroundColor) ? theme.colors[backgroundColor] : backgroundColor};
  display: flex;
  justify-content: center;
  align-items: center;
  align-self: flex-start;
  border-radius: 1000px;
  ${({ shadowBackground }) =>
    shadowBackground &&
    `shadow-color: #000;
  shadow-offset: { width: 0, height: 6 };
  shadow-opacity: 0.2;
  shadow-radius: 7px;
  elevation: 12;`}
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
