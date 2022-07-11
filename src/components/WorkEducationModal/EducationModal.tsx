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
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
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
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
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
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <TouchableOpacity onPress={onRequestClose}>
            <IconButton
              icon="arrow-left"
              color={theme.colors.primary}
              size={24}
              onPress={onRequestClose}
            />
          </TouchableOpacity>
          <Text
            style={{
              color: theme.colors.black,
              fontWeight: 'bold',
              fontSize: 16,
              alignSelf: 'center',
            }}>
            Add education
          </Text>
          <Pressable
            onPress={updateEducation}
            disabled={!institution || !gradYear}
            style={{
              height: 40,
              width: 60,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 10,
            }}>
            <Text
              style={{
                color:
                  !institution || !gradYear
                    ? theme.colors.disabled
                    : theme.colors.black,
                fontWeight: 'bold',
                fontSize: 16,
              }}>
              Add
            </Text>
          </Pressable>
        </View>
        <View
          style={{
            flex: 1,
            backgroundColor: theme.colors.white4,
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <View>
            <View style={styles.educationGroup}>
              <TextInput
                placeholder="Institution"
                value={institution}
                onChangeText={setInstitution}
                style={{
                  fontSize: 16,
                  color: theme.colors.black,
                }}
              />
            </View>
            <Pressable
              onPress={onShowPicker}
              style={{
                height: 40,
                width: SCREEN_WIDTH * 0.9,
                marginHorizontal: SCREEN_WIDTH * 0.05,
                backgroundColor: theme.colors.white,
                paddingVertical: 10,
                paddingHorizontal: 20,
                borderRadius: 20,
              }}>
              <Text
                style={{
                  color: !gradYear ? theme.colors.disabled : theme.colors.black,
                  fontSize: 16,
                }}>
                {gradYear || 'Graduation year'}
              </Text>
            </Pressable>
          </View>

          {showPicker && (
            <View
              style={{
                backgroundColor: theme.colors.white,
                width: SCREEN_WIDTH,
                height: SCREEN_HEIGHT * 0.3,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <PickerItem gradYear={gradYear} setGradYear={setGradYear} />
            </View>
          )}
        </View>
      </Modal>
    </WorkEducationContainer>
  )
}

export default EducationModal
