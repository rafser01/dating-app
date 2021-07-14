import React from 'react'
import { TextProps } from './Text.props'
import { TextStyled } from './Text.styled'

const Text = ({
  weight = 'normal',
  size = 14,
  color = 'font',
  align = 'left',
  children,
  style,
  font = 'alata',
  ...props
}: TextProps) => {
  return (
    <TextStyled
      {...props}
      color={color}
      size={size}
      font={font}
      style={[
        style,
        {
          fontWeight: weight,
          textAlign: align,
        },
      ]}>
      {children}
    </TextStyled>
  )
}

export default Text
