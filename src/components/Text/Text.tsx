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
      color={color}
      {...props}
      style={[
        style,
        {
          fontWeight: weight,
          textAlign: align,
          fontSize: size,
        },
      ]}>
      {children}
    </TextStyled>
  )
}

export default Text
