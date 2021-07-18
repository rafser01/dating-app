import styled from 'styled-components/native'
import { Colors, isColor } from '../../theme'
import { IconButton } from 'react-native-paper'

export const RoundButtonContainer = styled.TouchableOpacity<{ backgroundColor: Colors | string }>`
  background-color: ${({ backgroundColor, theme }) =>
    isColor(backgroundColor) ? theme.colors[backgroundColor] : backgroundColor};
  display: flex;
  justify-content: center;
  align-items: center;
  align-self: flex-start;
  border-radius: 1000px;
`

export const RoundButtonImgContent = styled.View<{ padding: number }>`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: ${({ padding }) => padding}px;
`

export const RoundButtonImg = styled.Image<{ size: number }>`
  resize-mode: center;
  width: ${({ size }) => `${size}px`};
  height: ${({ size }) => `${size}px`};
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
