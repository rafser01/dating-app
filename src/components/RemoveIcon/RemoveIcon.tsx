import React from 'react'
import RoundButton from '../RoundButton'
import RemovePNG from '../../assets/icons/remove.png'
import { RoundButtonProps } from '../RoundButton/RoundButton.props'
import { IconButton } from 'react-native-paper'
import { theme } from '../../theme'

const RemoveIcon = (props: RoundButtonProps) => (
  <RoundButton
    icon={'close-thick'}
    size={12}
    shadowBackground
    {...props}
    iconColor={theme.colors.font}
  />
)

export default RemoveIcon
