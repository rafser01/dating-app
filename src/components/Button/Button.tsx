import React from 'react'
import { translate } from '../../i18n'
import { ButtonProps } from './Button.props'
import { ButtonContainer, ButtonText } from './Button.styled'
import * as Amplitude from 'expo-analytics-amplitude'

const Button = ({
  text = '',
  tx,
  variant = 'contained',
  children,
  textProps,
  color = 'primary',
  onPress,
  ...props
}: ButtonProps) => {
  const content = tx ? translate(tx) : children ? children : text

  return (
    <ButtonContainer
      color={color}
      variant={variant}
      {...props}
      onPress={(event) => {
        Amplitude.logEventAsync(`Click ${content}`)
        if (onPress) {
          onPress(event)
        }
      }}>
      <ButtonText {...textProps}>{content}</ButtonText>
    </ButtonContainer>
  )
}

export default Button
