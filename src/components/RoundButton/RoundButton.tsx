import React from 'react'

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
  image,
  icon,
  iconColor,
  children,
}: RoundButtonProps) => {
  return (
    <RoundButtonContainer backgroundColor={backgroundColor} size={size}>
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
