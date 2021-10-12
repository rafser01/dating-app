import React from 'react'
import { translate } from '../../i18n'
import { ButtonProps } from './Button.props'
import { ButtonContainer, ButtonText } from './Button.styled'

const Button = ({
  text = '',
  tx,
  variant = 'contained',
  children,
  textProps,
  isPrimary,
  color = 'white',
  ...props
}: ButtonProps) => {
  const content = tx ? translate(tx) : children ? children : text

  return (
    <ButtonContainer color={color} variant={variant} {...props}>
      <ButtonText {...textProps} isPrimary={isPrimary}>{content}</ButtonText>
    </ButtonContainer>
  )
}

export default Button
