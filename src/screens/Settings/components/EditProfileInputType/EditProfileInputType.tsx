import React, { useEffect, useState } from 'react'
import EyeIcon from '../../../../assets/icons/eye.png'
import Ionicons from 'react-native-vector-icons/Ionicons'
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
import { Divider } from '../../../../components'
import { RestyleText } from '../../../../components/ReStyleText'
import { translate } from '../../../../i18n'
import { Image, StyleSheet } from 'react-native'
import { AlwaysVisibleLabel } from '../../../../components/EditProfileComponents/AlwaysVisibleLabel'

type Props = {
  onBackPress: () => void
  type: 'occupation' | 'job_title' | 'school' | 'first_name'
  defaultValue?: string | null
  defaultVisibility?: boolean
  title: string
  placeholder: string
  isAlwaysVisible?: boolean
}

const REQUIRED_FIELDS = ['first_name']
export const EditProfileInputType: React.FC<Props> = ({
  onBackPress,
  type,
  defaultValue,
  defaultVisibility,
  title,
  placeholder,
  isAlwaysVisible,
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
        if (REQUIRED_FIELDS.includes(type)) {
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

      {isAlwaysVisible ? (
        <AlwaysVisibleLabel />
      ) : (
        <Box marginTop="96">
          <Divider />
          <EditProfileCheckboxVisibility
            onPress={() => setVisible(!isVisible)}
            checked={isVisible}
          />
        </Box>
      )}
    </EditProfileContainer>
  )
}

