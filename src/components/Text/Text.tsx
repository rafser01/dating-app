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
  ...props
}: TextProps) => {
  return (
    <TextStyled
      {...props}
      color={color}
      size={size}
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
