import React from 'react'
import { GestureResponderEvent } from 'react-native'

import { RoundButtonProps } from './RoundButton.props'
import {
  RoundButtonContainer,
  RoundButtonImgContent,
  RoundButtonImg,
  RoundButtonIcon,
} from './RoundButton.styled'

const RoundButton = ({
  size = 70,
  backgroundColor = 'background',
  shadowBackground = false,
  image,
  icon,
  iconColor,
  children,
  ...props
}: RoundButtonProps) => {
  return (
    <RoundButtonContainer
      {...props}
      backgroundColor={backgroundColor}
      size={size}
      shadowBackground={shadowBackground}>
      {children ? (
        children
      ) : (
        <>
          {image && (
            <RoundButtonImgContent size={size}>
              <RoundButtonImg source={image} size={size} />
            </RoundButtonImgContent>
          )}
          {icon && (
            <RoundButtonIcon icon={icon} color={iconColor} size={size} />
          )}
        </>
      )}
    </RoundButtonContainer>
  )
}

export default RoundButton
