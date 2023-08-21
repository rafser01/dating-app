import React, { useState } from 'react'
import { Platform, View } from 'react-native'
import { Picker } from '@react-native-picker/picker'
import ScrollPicker from "react-native-wheel-scrollview-picker";
import { EditProfileContainer } from '../../../components/EditProfileComponents/EditProfileContainer'
import {
  convertToFeetAndInches,
  generateRange,
} from '../../../utils/Signup.Utils'
import { translate } from '../../../i18n'
import { Box } from '../../../components/Box'
import { WheelPicker } from 'react-native-wheel-picker-android'
import { TUserUpdateRequest } from '../../../fetchers/users.types'
import { updateUserProfile } from '../../../fetchers/users'
import { AppDispatch, getUserThunk } from '../../../store'
import { useMutation } from 'react-query'
import { useDispatch } from 'react-redux'
import { AlwaysVisibleLabel } from '../../../components/EditProfileComponents/AlwaysVisibleLabel'
import { Text } from '../../../components';
import { palette } from '../../../theme';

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
  console.log('default value ', defaultValue)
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
        <ScrollPicker
        dataSource={inches}
        selectedIndex={inches.filter((item, index) => {
          if(item == defaultValue) return index
        })[0]}
        renderItem={(data) => {
          return <View><Text>{convertToFeetAndInches(data)}</Text></View>
        }}
        onValueChange={(data) => {
          setSelectedHeight(data)
        }}
        wrapperHeight={180}
        wrapperBackground={palette.white}
        itemHeight={60}
        highlightColor={palette.black2}
        highlightBorderWidth={2}
      />
      {/* {Platform.OS == 'ios' ? (
        <Picker
          selectedValue={selectedHeight}
          onValueChange={(itemValue) => {
            setSelectedHeight(itemValue)
          }}>
          {inches.map((i) => {
            return (
              <Picker.Item
                key={i}
                label={convertToFeetAndInches(i)}
                value={i}
              />
            )
          })}
        </Picker>
      ) : (
        <Box flex={1} alignItems="center" marginTop={'xxxl'}>
          <WheelPicker
            selectedItem={2}
            data={inches.map((i) => convertToFeetAndInches(i))}
            onItemSelected={(i) => {
              setSelectedHeight(inches[i])
            }}
            isCyclic={true}
            itemTextSize={20}
          />
        </Box>
      )} */}
      <AlwaysVisibleLabel />
    </EditProfileContainer>
  )
}
