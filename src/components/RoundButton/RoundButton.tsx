import React from 'react'
import { RoundButtonProps } from './RoundButton.props'
import {
  RoundButtonContainer,
  RoundButtonImgContent,
  RoundButtonImg,
  RoundButtonIcon,
} from './RoundButton.styled'
import { theme } from '../../theme'

const RoundButton = ({
  size = 15,
  backgroundColor = 'background',
  shadowBackground = false,
  image,
  icon,
  iconColor,
  children,
  imageSize = 15,
  padding = 17,
  ...props
}: RoundButtonProps) => {
  return (
    <RoundButtonContainer
      {...props}
      backgroundColor={backgroundColor}
      style={
        shadowBackground
          ? {
              shadowColor: theme.colors.bl,
              shadowOffset: {
                width: 0,
                height: 1,
              },
              shadowOpacity: 0.125,
              shadowRadius: 2.5,
              elevation: 2,
            }
          : undefined
      }>
      {children ? (
        children
      ) : (
        <>
          {image && (
            <RoundButtonImgContent padding={padding}>
              <RoundButtonImg
                source={image}
                size={imageSize}
                resizeMode="contain"
              />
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
