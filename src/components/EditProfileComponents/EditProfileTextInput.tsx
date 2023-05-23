import React, { Dispatch, SetStateAction } from 'react'

import { Box } from '../Box'
import { TextInput, StyleSheet } from 'react-native'

type Props = {
  inputValue: string
  setInputValue?: Dispatch<SetStateAction<string>>
  placeHolder?: string
  isText?: boolean
}

export const EditProfileTextInput: React.FC<Props> = ({
  inputValue,
  setInputValue,
  placeHolder,
}) => {
  return (
    <Box
      borderBottomWidth={1}
      borderBottomColor="black"
      marginHorizontal="medium"
      height={40}
      justifyContent="center">
      <TextInput
        value={inputValue}
        onChangeText={setInputValue}
        style={[
          styles.input,
          // eslint-disable-next-line
          { fontStyle: !inputValue?.length ? 'italic' : 'normal' },
        ]}
        placeholder={placeHolder}
        placeholderTextColor="#999999"
      />
    </Box>
  )
}

const styles = StyleSheet.create({
  input: { fontSize: 20, fontFamily: 'Poppins-Medium', fontWeight: '500' },
})
