import React from 'react'
import { TextProps } from './Text.props'
import { TextStyled } from './Text.styled'

const Text = ({
  weight = 'normal',
  size = 20,
  color = 'textPrimary',
  align = 'left',
  children,
  style,
  ...props
}: TextProps) => {
  return (
    <TextStyled
      {...props}
      color={color}
      style={[
        style,
        {
          fontWeight: weight,
          fontSize: size,
          textAlign: align,
        },
      ]}>
      {children}
    </TextStyled>
  )
}

export default Text
