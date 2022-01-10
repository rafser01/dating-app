import React, { useEffect, useRef, useState } from 'react'
import { Modal, TextInput, Text, Pressable, View } from 'react-native'
import ActionSheet from 'react-native-actionsheet'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { IconButton } from 'react-native-paper'

import Margin from '../Margin'
import { theme } from '../../theme'
import {
  WorkEducationContainer,
  WorkEducationContainerText,
  IconRightButton,
} from './WorkEducation.styled'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import RightIcon from '../../assets/icons/right-icon.png'
import { useUserContext, useUserProfile } from '../../contexts/user'
import { useAuthContext } from '../../contexts/auth'
import messageHandler from '../../utils/message-handler'
import PickerItem from '../PickerItem'

const EducationModal = () => {
  const { top } = useSafeAreaInsets()
  const { user } = useAuthContext()
  const userProfile = useUserProfile(user?.id)
  const { updateUserProfile, getUserProfile } = useUserContext()

  const [isValid, setIsValid] = useState<boolean>(false)
  const [showModal, setShowModal] = useState<boolean>(false)
  const [showPicker, setShowPicker] = useState<boolean>(false)
  const [education, setEducation] = useState<string[] | undefined>([])
  const [institution, setInstitution] = useState<string | undefined>(
    education?.[0] || ''
  )
  const [gradYear, setGradYear] = useState<string | undefined>(
    education?.[1] || ''
  )

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const actionSheet: any = useRef()
  const optionArray = isValid ? ['Update', 'Cancel'] : ['Add', 'Cancel']

  useEffect(() => {
    if (institution === '' || gradYear === '') {
      if (user) {
        getUserProfile(user?.id)
        console.log('fetch user')
      }
    }
  }, [institution, gradYear])

  useEffect(() => {
    if (userProfile) {
      const education = userProfile?.education
      const educationArray = education?.split(' ')
      const institution = educationArray?.[0]
      const gradYear = educationArray?.[1]
      setEducation(educationArray)
      setInstitution(institution)
      setGradYear(gradYear)
    }
  }, [userProfile])

  useEffect(() => {
    if (
      (institution !== '' && institution !== undefined) ||
      (gradYear !== '' && gradYear !== undefined)
    ) {
      setIsValid(true)
    }
  }, [institution, gradYear])

  const onShowPicker = () => {
    //TODO: auto hide the date picker
    setShowPicker(!showPicker)
  }

  const onUpdateEducation = () => {
    setShowModal(!showModal)
  }

  const onRequestClose = () => {
    setShowModal(!showModal)
  }

  const updateEducation = () => {
    if (institution !== '' || gradYear !== '') {
      updateUserProfile({
        education: `${institution} ${gradYear}`,
      })
        .then(() => {
          if (institution) {
            setIsValid(true)
          }
        })
        .catch((err) => {
          messageHandler.danger(err.message)
        })
    }
    setShowModal(false)
  }

  const showActionSheet = () => {
    actionSheet?.current.show()
  }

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
