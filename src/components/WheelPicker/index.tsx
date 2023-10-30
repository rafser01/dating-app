import React from 'react'
import { Picker } from '../../libs/react-native-wheel-pick'
import { palette, typography } from '../../theme'
import { convertToFeetAndInches, generateRange } from '../../utils/Signup.Utils'
import { StyleSheet } from 'react-native'
import { IS_IOS } from '../../constants/breakpoint'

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
          fontFamily: isPostEdit
            ? `Poppins', sans-serif`
            : IS_IOS
            ? typography.poppins
            : typography['poppins-semibold'],
          fontSize: isPostEdit ? 20 : 24,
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
  itemStyle: { height: 330, fontWeight: IS_IOS ? '500' : '100' },
})
