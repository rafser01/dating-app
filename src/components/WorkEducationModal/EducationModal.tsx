import React, { useRef, useState } from 'react'
import { Modal, TextInput, Text, Pressable, View } from 'react-native'
import ActionSheet from 'react-native-actionsheet'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { IconButton } from 'react-native-paper'
import { useMutation, useQueryClient } from 'react-query'
import { useSelector } from 'react-redux'

import useOnceCall from '../../hooks/use-one-call/use-one-call'
import { updateUserProfile } from '../../fetchers/users'
import { TUserUpdateRequest } from '../../fetchers/users.types'

import Margin from '../Margin'
import { theme } from '../../theme'
import {
  WorkEducationContainer,
  WorkEducationContainerText,
  IconRightButton,
  styles,
} from './WorkEducation.styled'
import RightIcon from '../../assets/icons/right-icon.png'
import PickerItem from '../PickerItem'
import { AppDispatch, RootState } from '../../store'
import { useDispatch } from 'react-redux'
import { getUserThunk } from '../../store/user'

const EducationModal = () => {
  const queryClient = useQueryClient()
  const { top } = useSafeAreaInsets()

  const [showModal, setShowModal] = useState<boolean>(false)
  const [showPicker, setShowPicker] = useState<boolean>(false)
  const [institution, setInstitution] = useState<string | undefined>()
  const [gradYear, setGradYear] = useState<string | undefined>()

  const { user } = useSelector((state: RootState) => state.auth)
  const dispatch = useDispatch<AppDispatch>()
  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['UserProfile', user?.id])
        dispatch(getUserThunk())
        setShowModal(false)
      },
    }
  )

  useOnceCall(async () => {
    if (user?.education) {
      const education = user?.education
      const educationArray = education?.split(' ')
      const gradYear = educationArray?.pop()
      const institution = educationArray.join(' ')
      setInstitution(institution)
      setGradYear(gradYear)
    }
  }, !!user)

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const actionSheet: any = useRef()

  const onShowPicker = () => {
    setShowPicker(!showPicker)
  }

  const onUpdateEducation = () => {
    setShowModal(true)
  }

  const onRequestClose = () => {
    updateEducation()
    setShowModal(false)
  }

  const updateEducation = async () => {
    if (institution !== '' || gradYear !== '') {
      await mutateUpdateUserProfile({
        education: `${institution} ${gradYear}`,
      })
    }
  }

  const showActionSheet = () => {
    actionSheet?.current.show()
  }

  const isValid =
    (institution !== '' && institution !== undefined) ||
    (gradYear !== '' && gradYear !== undefined)
  const optionArray = isValid ? ['Update', 'Cancel'] : ['Add', 'Cancel']

  return (
    <WorkEducationContainer valid={isValid} onPress={showActionSheet}>
      <View style={styles.rowCenter}>
        <WorkEducationContainerText valid={isValid}>
          {(institution && gradYear && `${institution} ${gradYear}`) ||
            'Add education'}
        </WorkEducationContainerText>
        <IconRightButton source={RightIcon} />
      </View>

      <ActionSheet
        ref={actionSheet}
        title={
          isValid
            ? 'Would you like to update your education?'
            : 'Would you like to add your education?'
        }
        options={optionArray}
        cancelButtonIndex={1}
        tintColor="#000"
        onPress={(index) => {
          if (index === 0) {
            onUpdateEducation()
          } else {
            return
          }
        }}
      />

      <Modal
        visible={showModal}
        animated={true}
        onRequestClose={onRequestClose}
        animationType="slide">
        <Margin mt={`${top}px`} />
        <View style={styles.rowSpaceBetween}>
          <TouchableOpacity onPress={onRequestClose}>
            <IconButton
              icon="arrow-left"
              color={theme.colors.primary}
              size={24}
              onPress={onRequestClose}
            />
          </TouchableOpacity>
          <Text style={styles.addEducation}>Add education</Text>
          <Pressable
            onPress={updateEducation}
            disabled={!institution || !gradYear}
            style={styles.addContainer}>
            <Text
              style={[
                {
                  color:
                    !institution || !gradYear
                      ? theme.colors.disabled
                      : theme.colors.black,
                },
                styles.addText,
              ]}>
              Add
            </Text>
          </Pressable>
        </View>
        <View style={styles.educationGroupContainer}>
          <View>
            <View style={styles.educationGroup}>
              <TextInput
                placeholder="Institution"
                placeholderTextColor={theme.colors.grey3}
                value={institution}
                onChangeText={setInstitution}
                style={styles.textInputStyle}
              />
            </View>
            <Pressable
              onPress={onShowPicker}
              style={styles.gradYearContainerStyle}>
              <Text
                style={[
                  {
                    color: !gradYear ? theme.colors.grey3 : theme.colors.black,
                  },
                  styles.gradYearText,
                ]}>
                {gradYear || 'Graduation year'}
              </Text>
            </Pressable>
          </View>

          {showPicker && (
            <View style={styles.pickerContainer}>
              <PickerItem gradYear={gradYear} setGradYear={setGradYear} />
            </View>
          )}
        </View>
      </Modal>
    </WorkEducationContainer>
  )
}

export default EducationModal
