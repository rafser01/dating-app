import React, { FC } from 'react'
import { StyleSheet, TextStyle } from 'react-native'
import { ReStyleTextInput } from '../ReStyleText'

import { palette, typography } from '../../theme'
type Props = {
  style: TextStyle
  placeHolderText?: string
  value: string
  setValue: (v: string) => void
}
export const SignUpInput: FC<Props> = ({
  style,
  placeHolderText,
  value,
  setValue,
}) => {
  return (
    <ReStyleTextInput
      placeholderTextColor={palette.white2}
      style={[
        styles.input, // eslint-disable-next-line
        {
          fontSize: value?.length ? 24 : 20,
          fontStyle: value?.length ? 'normal' : 'italic',
          fontFamily: value?.length
            ? typography['poppins-semibold']
            : 'poppins',
          ...style,
        },
      ]}
      // borderBottomWidth={1}
      placeholder={placeHolderText}
      value={value}
      onChangeText={setValue}
    />
  )
}

const styles = StyleSheet.create({
  input: {
    fontFamily: typography['poppins-semibold'],
  },
})
