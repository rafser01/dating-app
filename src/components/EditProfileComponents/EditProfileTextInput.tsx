import React, { Dispatch, SetStateAction } from 'react'

import { Box } from '../Box'
import { SignUpInput } from '../Input/SignupInput'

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
      borderBottomWidth={0.5}
      borderBottomColor="black"
      marginHorizontal="medium"
      height={40}
      justifyContent="center"
      marginTop={'xl'}>
      <SignUpInput
        value={inputValue}
        setValue={setInputValue}
        placeHolderText={placeHolder}
      />
    </Box>
  )
}
