import React, { useState } from 'react'
import { ScrollView, View } from 'react-native'
import ScrollPicker from 'react-native-wheel-scrollview-picker'
import { EditProfileContainer } from '../../../components/EditProfileComponents/EditProfileContainer'
import {
  convertToFeetAndInches,
  generateRange,
} from '../../../utils/Signup.Utils'
import { translate } from '../../../i18n'

import { TUserUpdateRequest } from '../../../fetchers/users.types'
import { updateUserProfile } from '../../../fetchers/users'
import { AppDispatch, getUserThunk } from '../../../store'
import { useMutation } from 'react-query'
import { useDispatch } from 'react-redux'
import { AlwaysVisibleLabel } from '../../../components/EditProfileComponents/AlwaysVisibleLabel'
import { Text } from '../../../components'
import { palette } from '../../../theme'
import { SCREEN_HEIGHT } from '../../../constants'

type Props = {
  defaultValue: number
  backAction: () => void
}

export const EditHeight: React.FC<Props> = ({ defaultValue, backAction }) => {
  const inches = generateRange()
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
        // ampli.identify(undefined, { height: selectedHeight })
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
      <ScrollView>
        <ScrollPicker
          dataSource={inches}
          selectedIndex={
            inches.filter((item, index) => {
              if (item == defaultValue) return index
            })[0]
          }
          renderItem={(data) => {
            return (
              <View>
                <Text>{convertToFeetAndInches(data)}</Text>
              </View>
            )
          }}
          onValueChange={(data) => {
            setSelectedHeight(data)
          }}
          wrapperHeight={SCREEN_HEIGHT * 0.55}
          wrapperBackground={palette.white}
          itemHeight={60}
          highlightColor={palette.black2}
          highlightBorderWidth={2}
        />
      </ScrollView>
      <AlwaysVisibleLabel />
    </EditProfileContainer>
  )
}
