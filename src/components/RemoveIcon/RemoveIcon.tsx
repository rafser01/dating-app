import React from 'react'
import RoundButton from '../RoundButton'
import RemovePNG from '../../assets/icons/remove.png'
import { RoundButtonProps } from '../RoundButton/RoundButton.props'

const RemoveIcon = (props: RoundButtonProps) => (
  <RoundButton image={RemovePNG} size={7.5} shadowBackground {...props} />
)

export default RemoveIcon
