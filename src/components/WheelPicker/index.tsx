import React from 'react'
import { Picker } from '../../libs/react-native-wheel-pick'
import { palette, typography } from '../../theme'
import { convertToFeetAndInches, generateRange } from '../../utils/Signup.Utils'
import { StyleSheet } from 'react-native'

type Props = {
  isPostEdit?: boolean
  onValueChange: (v: number) => void
  selectedValue: number | null
}

export const HeightPicker: React.FC<Props> = ({
  selectedValue,
  onValueChange,
  isPostEdit,
}) => {
  const inches = generateRange()
  return (
    <Picker
      selectedValue={selectedValue || 65}
      itemStyle={[
        styles.itemStyle,
        // eslint-disable-next-line
        {
          fontFamily: isPostEdit ? `Poppins', sans-serif` : typography.poppins,
          fontSize: isPostEdit ? 20 : 22,
        },
      ]}
      style={{ backgroundColor: palette.white }}
      textColor={palette.black}
      selectedColor={palette.deepGray}
      pickerData={inches.map((item) => ({
        value: item,
        label: convertToFeetAndInches(item),
      }))}
      onValueChange={onValueChange}
    />
  )
}

const styles = StyleSheet.create({
  itemStyle: { height: 330, fontWeight: 'bold' },
})
