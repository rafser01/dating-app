import React, { useEffect, useState } from 'react'
import { Box } from '../../../../components/Box'
import { EditProfileCheckboxVisibility } from '../../../../components/EditProfileComponents/EditProfileCheckboxVisibility'

import { EditProfileContainer } from '../../../../components/EditProfileComponents/EditProfileContainer'
import { EditProfileTextInput } from '../../../../components/EditProfileComponents/EditProfileTextInput'
import { updateUserProfile } from '../../../../fetchers/users'
import { TUserUpdateRequest } from '../../../../fetchers/users.types'
import { useDispatch } from 'react-redux'
import { AppDispatch, getUserThunk } from '../../../../store'
import { useDebounce } from 'use-debounce'
import { useMutation } from 'react-query'

type Props = {
  onBackPress: () => void
  type: 'occupation' | 'job_title' | 'school'
  defaultValue?: string | null
  defaultVisibility?: boolean
  title: string
  placeholder: string
}

const REQUIRED_FIELDS = ['name',]
export const EditProfileInputType: React.FC<Props> = ({
  onBackPress,
  type,
  defaultValue,
  defaultVisibility,
  title,
  placeholder,
}) => {
  const [isVisible, setVisible] = useState<boolean>(
    defaultVisibility === false ? false : true
  )
  const [inputFieldValue, setInputFieldValue] = useState<string>(
    defaultValue ? defaultValue : ''
  )
  const [initialValue, setInitialValue] = useState<string>(
    defaultValue ? defaultValue : ''
  )
  const [initialVisibility, setInitialVisibility] = useState<boolean>(
    defaultVisibility === false ? false : true
  )
  const dispatch = useDispatch<AppDispatch>()

  const [debounced_input_value] = useDebounce(inputFieldValue, 500)

  useEffect(() => {
    update()
  }, [debounced_input_value, isVisible])

  useEffect(() => {
    if (defaultValue) {
      setInitialValue(defaultValue)
      setInitialVisibility(defaultVisibility == false ? false : true)
    }
  }, [])

  const update = () => {
    // if (type == 'occupation' && inputFieldValue?.length < 2) {
    //   return
    // }
    // if (inputFieldValue?.length < 1) {
    //   return
    // }
    const request_body = {
      [type]: inputFieldValue,
      [`${type}_visible`]: isVisible,
    }

    mutateUpdateUserProfile(request_body)
  }

  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: () => {
        dispatch(getUserThunk())
      },
    }
  )
  return (
    <EditProfileContainer
      leftIconAction={() => {
        setVisible(true)
        if(REQUIRED_FIELDS.includes(type)){
          if (inputFieldValue?.length < 3 && initialValue) {
            const request_body = {
              [type]: initialValue,
              [`${type}_visible`]: initialVisibility,
            }
  
            mutateUpdateUserProfile(request_body)
          }
        }
        
        onBackPress && onBackPress()
      }}
      title={title}>
      <EditProfileTextInput
        inputValue={inputFieldValue}
        setInputValue={setInputFieldValue}
        placeHolder={placeholder}
      />

      <Box marginTop="96">
        <EditProfileCheckboxVisibility
          onPress={() => setVisible(!isVisible)}
          checked={isVisible}
        />
      </Box>
    </EditProfileContainer>
  )
}
