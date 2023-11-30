import React from 'react'
import { TextInput } from 'react-native'
import Checkbox from '../../../../../components/Checkbox'
import { Color } from '../../../../../theme/color'
import { SurveyElementProps } from '../SurveyModal.props'
import { styles } from '../SurveyModal.styled'

export const SurveyElement: React.FC<SurveyElementProps> = ({
  title,
  // onChangeOther,
  inputOther,
  checked,
  handleCheck,
  item,
}) => {
  switch (true) {
    // case title.includes('Other') && checked:
    //   return (
    //     <TextInput
    //       value={inputOther}
    //       multiline={true}
    //       textAlignVertical="auto"
    //       textAlign="left"
    //       // onChangeText={onChangeOther}
    //       style={styles.surveyElementInput}
    //       selectionColor={Color.PURPLE}
    //     />
    //   )
    default:
      return (
        <Checkbox
          title={title}
          checked={checked}
          onCheckChange={(checked) =>
            handleCheck({ ...item, checked: checked })
          }
        />
      )
  }
}
