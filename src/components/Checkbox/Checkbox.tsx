import React from 'react'
import { IconButton } from 'react-native-paper'
import { theme } from '../../theme'
import { CheckboxProps } from './Checkbox.props'
import {
  CheckboxContainer,
  CheckboxContentContainer,
  CheckboxTitle,
} from './Checkbox.styled'

const Checkbox = ({ onCheckChange, checked, title }: CheckboxProps) => {
  const handleChecked = () => onCheckChange(!checked)

  return (
    <CheckboxContainer>
      <CheckboxContentContainer checked={checked} onPress={handleChecked}>
        {checked && (
          <IconButton icon="check-bold" color={theme.colors.white} size={18} />
        )}
      </CheckboxContentContainer>
      {title && <CheckboxTitle>{title}</CheckboxTitle>}
    </CheckboxContainer>
  )
}

export default Checkbox
