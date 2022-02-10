import React, { useRef, useState } from 'react'
import { Modal, TextInput, Text, Pressable, View } from 'react-native'
import ActionSheet from 'react-native-actionsheet'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { IconButton } from 'react-native-paper'
import { useMutation, useQuery, useQueryClient } from 'react-query'

import useOnceCall from '../../hooks/use-one-call/use-one-call'
import { updateUserProfile, getMe } from '../../fetchers/users'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'

import Margin from '../Margin'
import { theme } from '../../theme'
import {
  WorkEducationContainer,
  WorkEducationContainerText,
  IconRightButton,
} from './WorkEducation.styled'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import RightIcon from '../../assets/icons/right-icon.png'
import messageHandler from '../../utils/message-handler'
import PickerItem from '../PickerItem'

const EducationModal = () => {
  const queryClient = useQueryClient()
  const { top } = useSafeAreaInsets()

  const [showModal, setShowModal] = useState<boolean>(false)
  const [showPicker, setShowPicker] = useState<boolean>(false)
  const [institution, setInstitution] = useState<string | undefined>()
  const [gradYear, setGradYear] = useState<string | undefined>()

  const { data: user } = useQuery<TUser, Error>(['Me'], () => getMe())

  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['UserProfile', user?.id])
        setShowModal(false)
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err: any) => {
        messageHandler.danger(JSON.stringify(err.response.data), false)
      },
    }
  )

  useOnceCall(async () => {
    if (user?.education) {
      const education = user?.education
      const educationArray = education?.split(' ')
      const institution1 = educationArray?.[0]
      const institution2 = educationArray?.[1]
      const gradYear = educationArray?.[educationArray.length - 1]
      if (institution2 === gradYear) {
        setInstitution(institution1)
      } else {
        setInstitution(institution1 + ' ' + institution2)
      }
      setGradYear(gradYear)
    }
  }, !!user)

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const actionSheet: any = useRef()

  const onShowPicker = () => {
    //TODO: auto hide the date picker
    setShowPicker(!showPicker)
  }

  const onUpdateEducation = () => {
    setShowModal(true)
  }

  const onRequestClose = () => {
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
              color: 'black',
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
                  !institution || !gradYear ? theme.colors.disabled : 'black',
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
            backgroundColor: '#f6f6f6',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <View>
            <TextInput
              placeholder="Institution"
              value={institution}
              multiline={true}
              onChangeText={setInstitution}
              style={{
                height: 40,
                width: SCREEN_WIDTH * 0.9,
                marginHorizontal: SCREEN_WIDTH * 0.05,
                backgroundColor: 'white',
                paddingVertical: 10,
                paddingHorizontal: 20,
                borderRadius: 20,
                color: 'black',
                fontSize: 16,
                marginVertical: 20,
              }}
            />
            <Pressable
              onPress={onShowPicker}
              style={{
                height: 40,
                width: SCREEN_WIDTH * 0.9,
                marginHorizontal: SCREEN_WIDTH * 0.05,
                backgroundColor: 'white',
                paddingVertical: 10,
                paddingHorizontal: 20,
                borderRadius: 20,
              }}>
              <Text
                style={{
                  color: !gradYear ? theme.colors.disabled : 'black',
                  fontSize: 16,
                }}>
                {gradYear || 'Graduation year'}
              </Text>
            </Pressable>
          </View>

          {showPicker && (
            <View
              style={{
                backgroundColor: 'white',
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
