import React, { useState } from 'react'
import { EditProfileContainer } from '../../../components/EditProfileComponents/EditProfileContainer'
import { translate } from '../../../i18n'

import { TUserUpdateRequest } from '../../../fetchers/users.types'
import { updateUserProfile } from '../../../fetchers/users'
import { AppDispatch, getUserThunk } from '../../../store'
import { useMutation } from 'react-query'
import { useDispatch } from 'react-redux'
import { AlwaysVisibleLabel } from '../../../components/EditProfileComponents/AlwaysVisibleLabel'

import { HeightPicker } from '../../../components/WheelPicker'
import { Box } from '../../../components/Box'

type Props = {
  defaultValue: number
  backAction: () => void
}

export const EditHeight: React.FC<Props> = ({ defaultValue, backAction }) => {
  const [selectedHeight, setSelectedHeight] = useState<number>(
    defaultValue || 0
  )
  const dispatch = useDispatch<AppDispatch>()
  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) =>
      updateUserProfile({
        ...body,
      }),
    {
      onSuccess: () => {
        dispatch(getUserThunk())
      },
    }
  )

  return (
    <EditProfileContainer
      leftIconAction={() => {
        if (!selectedHeight) {
          return
        }
        mutateUpdateUserProfile({
          height: selectedHeight,
        })
        backAction && backAction()
      }}
      title={translate('settings.height')}>
      <Box marginBottom={'xxxl'}>
        <HeightPicker
          isPostEdit={true}
          selectedValue={defaultValue}
          onValueChange={(item) => setSelectedHeight(item)}
        />
      </Box>
      {/* </ScrollView> */}
      <AlwaysVisibleLabel />
    </EditProfileContainer>
  )
}
