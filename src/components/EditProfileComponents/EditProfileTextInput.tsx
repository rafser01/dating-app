import React, { Dispatch, SetStateAction } from 'react'

import { Box } from '../Box'
import { TextInput, StyleSheet } from 'react-native'

type Props = {
  inputValue: string
  setInputValue: Dispatch<SetStateAction<string>>
  placeHolder: string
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
      marginTop="xl"
      marginHorizontal="medium"
      height={40}
      justifyContent="center">
      <TextInput
        value={inputValue}
        onChangeText={setInputValue}
        style={styles.input}
        placeholder={placeHolder}
      />
    </Box>
  )
}

const styles = StyleSheet.create({
  input: { fontSize: 18, fontStyle: 'italic' },
})
