import React, { useEffect, useState } from 'react'
import EyeOffIcon from '../../../../assets/icons/eye-off.png'

import { EditProfileContainer } from '../../../../components/EditProfileComponents/EditProfileContainer'
import TickFilledIcon from '../../../../assets/icons/tick-mark-filled.png'

import { Box } from '../../../../components/Box'
import { RestyleText } from '../../../../components/ReStyleText'
import { palette } from '../../../../theme'
import { Divider } from '../../../../components'
import { translate } from '../../../../i18n'
import {
  Image,
  Platform,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native'
import { EditProfileCheckboxVisibility } from '../../../../components/EditProfileComponents/EditProfileCheckboxVisibility'
import { useMutation } from 'react-query'
import { updateUserProfile } from '../../../../fetchers/users'
import { useDispatch } from 'react-redux'
import { AppDispatch, RootState, getUserThunk } from '../../../../store'
import { TUserUpdateRequest } from '../../../../fetchers/users.types'
import { extractChurchTeachingsKey } from '../../../../utils/SettingsUtils'
import { useSelector } from 'react-redux'
import { ampli } from '../../../../ampli'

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
  isMultipleSelection?: boolean
  source?: 'signup' | 'post_signup'
  callback?: (v: string) => void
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
  isMultipleSelection,
  source,
  callback,
}) => {
  const [selectedItem, setSelectedItem] = useState<number | null>(null)
  const [selectedItems, setSelectedItems] = useState<string[]>([])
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
    const keys: string[] = user
      ? Object.keys(user).filter((element) =>
          element.includes('church_teaching')
        )
      : []
    const data = []
    keys.forEach((item) => {
      if (item != 'church_teaching_visible') {
        if (user[item]) {
          data.push(item)
        }
      }
    })
    setSelectedItems(data)
  }, [isMultipleSelection])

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
        callback && callback(parse ? `${parse(value)}` : value)
      } else {
        const keys = extractChurchTeachingsKey(user, value)
        if (keys?.key) {
          const previous_state = user[keys?.key]
          if (selectedItems.indexOf('church_teaching_none') != -1) {
            ampli.fillChurchTeachings({
              has_church_teachings: false,
              church_teaching_none: true,
            })
            mutateUpdateUserProfile({
              [keys.key]: !previous_state,
              [userAttributeForVisibility
                ? userAttributeForVisibility
                : `${keys.key}_visible`]: isVisible,
              [keys.unSelectedItems[0]]: false,
              [keys.unSelectedItems[1]]: false,
              [keys.unSelectedItems[2]]: false,
              [keys.unSelectedItems[3]]: false,
              [keys.unSelectedItems[4]]: false,
              [keys.unSelectedItems[5]]: false,
            })
            return
          }
          ampli.fillChurchTeachings({
            has_church_teachings: true,
            church_teaching_none: false,
          })
          mutateUpdateUserProfile({
            [keys.key]: !previous_state,
            [userAttributeForVisibility
              ? userAttributeForVisibility
              : `${keys.key}_visible`]: isVisible,
            church_teaching_none: false,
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
          <TouchableOpacity onPress={onPress}>
            <Image style={styles.icon} source={TickFilledIcon} />
          </TouchableOpacity>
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
  const onPressMultiSelection = (index, item) => {
    const none_of_the_above = 'church_teaching_none'
    let data = [...selectedItems]

    if (data.indexOf(item) != -1) {
      data.splice(data.indexOf(item), 1)
    } else {
      data.push(item)
    }

    if (data.includes(none_of_the_above) && item == none_of_the_above) {
      data = [none_of_the_above]
    }

    if (data.includes(none_of_the_above) && item != none_of_the_above) {
      data.splice(selectedItems.indexOf(none_of_the_above), 1)
    }

    if (data.length == 0) {
      data.push(none_of_the_above)
    }
    setSelectedItems(data)
    setSelectedItem(index)
  }
  const DynamicView = source == 'signup' ? View : EditProfileContainer
  return (
    <DynamicView
      leftIconAction={() => {
        onBackPress && onBackPress()
      }}
      title={title}>
      <Box style={styles.container}>
        {data.map((item, index) => (
          <Box key={index}>
            <TouchableOpacity
              onPress={() => {
                if (isMultipleSelection) {
                  onPressMultiSelection(
                    index,
                    extractChurchTeachingsKey(user, item).key
                  )
                  return
                }
                setSelectedItem(index)
              }}>
              <Box
                marginVertical={'small'}
                flexDirection="row"
                alignItems="center"
                justifyContent="space-between">
                <Box flex={0.9}>
                  <RestyleText fontFamily="Poppins-Medium" fontSize={14}>
                    {item}
                  </RestyleText>
                </Box>
                <Box justifyContent="flex-end">
                  <CheckboxIcon
                    onPress={() => {
                      if (isMultipleSelection) {
                        onPressMultiSelection(
                          index,
                          extractChurchTeachingsKey(user, item).key
                        )
                      } else {
                        setSelectedItem(index)
                      }
                    }}
                    isSelected={
                      isMultipleSelection
                        ? selectedItems.indexOf(
                            extractChurchTeachingsKey(user, item).key
                          ) != -1
                        : index == selectedItem
                    }
                  />
                </Box>
              </Box>
            </TouchableOpacity>
            {data.length - 1 == index ? null : <Divider />}
          </Box>
        ))}
      </Box>

      {isAlwaysHidden ? (
        <Box style={styles.hiddenOnProfile}>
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
        <Box marginTop={Platform.OS == 'ios' ? 96 : 'xxl'}>
          <EditProfileCheckboxVisibility
            onPress={() => setVisible(!isVisible)}
            checked={isVisible}
          />
        </Box>
      )}
    </DynamicView>
  )
}

const styles = StyleSheet.create({
  icon: { width: 20, height: 20, marginVertical: 14 },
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
  eyeOffIcon: { width: 30, height: 30 },
  hiddenOnProfile: { marginHorizontal: 15, marginTop: 50 },
  container: { marginTop: 30, marginHorizontal: 20 },
})
