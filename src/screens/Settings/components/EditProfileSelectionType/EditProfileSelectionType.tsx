import React, { useEffect, useState } from 'react'
import EyeOffIcon from '../../../../assets/icons/eye-off.png'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { EditProfileContainer } from '../../../../components/EditProfileComponents/EditProfileContainer'
import TickFilledIcon from '../../../../assets/icons/tick-mark-filled.png'
import { IconButton } from 'react-native-paper'
import { Box } from '../../../../components/Box'
import { RestyleText } from '../../../../components/ReStyleText'
import { palette } from '../../../../theme'
import { Divider } from '../../../../components'
import { translate } from '../../../../i18n'
import { Image, StyleSheet, TouchableOpacity } from 'react-native'
import { EditProfileCheckboxVisibility } from '../../../../components/EditProfileComponents/EditProfileCheckboxVisibility'
import { useMutation } from 'react-query'
import { updateUserProfile } from '../../../../fetchers/users'
import { useDispatch } from 'react-redux'
import { AppDispatch, RootState, getUserThunk } from '../../../../store'
import { TUserUpdateRequest } from '../../../../fetchers/users.types'
import { extractChurchTeachingsKey } from '../../../../utils/SettingsUtils'
import { useSelector } from 'react-redux'

type Props = {
  onBackPress: () => void
  title: string
  selectionType: 'checkbox' | 'radio'
  data: string[]
  selectedValue: string
  isAlwaysHidden?: boolean
  defaultVisibility?: boolean
  userAttribute: string
  userAttributeForVisibility?: string
  parse?: (value: string) => string
}
export const EditProfileSelectionType: React.FC<Props> = ({
  onBackPress,
  title,
  selectedValue = '',
  selectionType = 'radio',
  data = [],
  isAlwaysHidden = false,
  defaultVisibility,
  userAttribute,
  userAttributeForVisibility,
  parse,
}) => {
  const [selectedItem, setSelectedItem] = useState<number | null>(null)
  const [isVisible, setVisible] = useState<boolean>(
    defaultVisibility === false ? false : true
  )
  const { user } = useSelector((state: RootState) => state.auth)
  const dispatch = useDispatch<AppDispatch>()

  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: () => {
        dispatch(getUserThunk())
      },
    }
  )

  useEffect(() => {
    if (selectedValue) {
      const index = data.indexOf(selectedValue)
      setSelectedItem(index)
    }
  }, [selectedValue, defaultVisibility])
  useEffect(() => {
    if (selectedItem != null) {
      const value = data[selectedItem]
      if (userAttribute) {
        mutateUpdateUserProfile({
          [userAttribute]: parse ? `${parse(value)}` : value,
          [`${userAttribute}_visible`]: isVisible,
        })
      } else {
        const keys = extractChurchTeachingsKey(user, value)
        if (keys?.key) {
          mutateUpdateUserProfile({
            [keys.key]: true,
            [userAttributeForVisibility
              ? userAttributeForVisibility
              : `${keys.key}_visible`]: isVisible,
            [keys.unSelectedItems[0]]: false,
            [keys.unSelectedItems[1]]: false,
            [keys.unSelectedItems[2]]: false,
            [keys.unSelectedItems[3]]: false,
            [keys.unSelectedItems[4]]: false,
          })
        }
      }
    }
  }, [selectedItem, isVisible])

  const CheckboxIcon = ({
    isSelected,
    onPress,
  }: {
    isSelected: boolean
    onPress: () => void
  }) => {
    if (selectionType == 'checkbox') {
      if (isSelected) {
        return (
          <Image style={styles.icon} source={TickFilledIcon} />
        )
      } else {
        return (
          <TouchableOpacity onPress={onPress} style={styles.squareUnSelect} />
        )
      }
    } else {
      return (
        <TouchableOpacity
          onPress={onPress}
          style={isSelected ? styles.radioSelected : styles.radioUnselect}
        />
      )
    }
  }
  return (
    <EditProfileContainer
      leftIconAction={() => {
        onBackPress && onBackPress()
      }}
      title={title}>
      {data.map((item, index) => (
        <Box key={index} marginHorizontal={'xl'}>
          <TouchableOpacity onPress={() => setSelectedItem(index)}>
            <Box
              marginVertical={'small'}
              flexDirection="row"
              alignItems="center"
              justifyContent="space-between"
              >
              <Box flex={.9}>
                <RestyleText fontFamily="Poppins-Regular" fontSize={15}>
                  {item}
                </RestyleText>
              </Box>
              <Box flex={.1} justifyContent="flex-end">
                <CheckboxIcon
                  onPress={() => setSelectedItem(index)}
                  isSelected={index == selectedItem}
                />
              </Box>
            </Box>
          </TouchableOpacity>
          {data.length - 1 == index ? null : <Divider />}
        </Box>
      ))}

      {isAlwaysHidden ? (
        <Box marginHorizontal={'xl'} marginTop={'xxl'}>
          <Divider />
          <Box flexDirection="row" alignItems="center" marginTop={'xl'}>
            <Image style={styles.eyeOffIcon} source={EyeOffIcon} />
            <RestyleText
              marginLeft={'small'}
              fontFamily="Poppins-Regular"
              fontSize={15}>
              {translate('common.hiddenOnProfile')}
            </RestyleText>
          </Box>
        </Box>
      ) : (
        <Box marginTop="96">
          <EditProfileCheckboxVisibility
            onPress={() => setVisible(!isVisible)}
            checked={isVisible}
          />
        </Box>
      )}
    </EditProfileContainer>
  )
}

const styles = StyleSheet.create({
  icon: {width: 20, height: 20, marginVertical: 14},
  squareUnSelect: {
    width: 20,
    height: 20,
    borderRadius: 4,
    backgroundColor: palette.grey6,
    marginVertical: 14,
    marginRight: -3,
  },
  radioUnselect: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: palette.grey6,
    marginVertical: 14,
    marginRight: -3,
  },
  radioSelected: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginVertical: 14,
    marginRight: -3,
    borderColor: palette.primary,
    borderWidth: 7,
  },
  eyeOffIcon: {width: 30, height: 30}
})
