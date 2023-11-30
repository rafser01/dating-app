import React from 'react'

import Checkbox from '../../../../../components/Checkbox'

import { SurveyElementProps } from '../SurveyModal.props'

export const SurveyElement: React.FC<SurveyElementProps> = ({
  title,

  checked,
  handleCheck,
  item,
}) => {
  return (
    <Checkbox
      title={title}
      checked={checked}
      onCheckChange={(checked) => handleCheck({ ...item, checked: checked })}
    />
  )
}
