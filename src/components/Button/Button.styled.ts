import styled, { css, ThemeProps } from 'styled-components/native'
import { margin } from '../Margin/Margin'
import { ButtonVariant } from './Button.props'
import { FlattenInterpolation } from 'styled-components'
import { isColor, Theme, typography } from '../../theme'
import { Colors } from '../../theme'
import Text from '../Text'

type ContainerProps = {
  variant: ButtonVariant
  color: Colors | string
}

const containedStyle = css<ContainerProps>`
  background-color: ${({ color, theme }) =>
    isColor(color) ? theme.colors[color] : color};
`

const textStyle = css`
  background-color: transparent;
`

const containerStyles: Record<
  ButtonVariant,
  FlattenInterpolation<ContainerProps & ThemeProps<Theme>>
> = {
  contained: containedStyle,
  text: textStyle,
}

export const ButtonContainer = styled.TouchableOpacity.attrs({
  activeOpacity: 0.99,
})<ContainerProps>`
  ${margin}
  background-color: ${({ theme }) => theme.colors.primary};
  height: 44px;
  border-radius: 50px;
  align-items: center;
  justify-content: center;
  ${({ variant }) => containerStyles[variant]};
`

export const ButtonText = styled(Text).attrs((props) => ({
  fontFamily: typography.poppins,
  size: 16,
  ...props,
}))`
  color: ${({ color }) => (color ? color : 'white')};
`
