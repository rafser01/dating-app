import React from 'react'
import { translate } from '../../i18n'
import { ButtonProps } from './Button.props'
import { ButtonContainer, ButtonText } from './Button.styled'

const ButtonPrimary = ({
  text = '',
  tx,
  variant = 'contained',
  children,
  textProps,
  color = 'primary',
  ...props
}: ButtonProps) => {
  const content = tx ? translate(tx) : children ? children : text

  return (
    <ButtonContainer color={color} variant={variant} {...props}>
      <ButtonText {...textProps}>{content}</ButtonText>
    </ButtonContainer>
  )
}

export default ButtonPrimary
