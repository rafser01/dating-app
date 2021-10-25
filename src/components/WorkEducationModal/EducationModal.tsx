import React, { useEffect, useRef, useState } from 'react'
import {
  KeyboardAvoidingView,
  Modal,
  TextInput,
  Text,
  Pressable,
  View,
} from 'react-native'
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

const EducationModal = () => {
  const { top } = useSafeAreaInsets()

  const [isValid, setIsValid] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [institution, setInstitution] = useState('')
  const [gradYear, setGradYear] = useState('')

  const onUpdateAboutMe = () => {
    setShowModal(!showModal)
  }
  const onRequestClose = () => {
    if (institution !== '' || gradYear !== '') {
      //TODO: Send the about me data to back end.
      setIsValid(true)
    }
    setShowModal(!showModal)
  }
  const updateAboutMe = () => {
    if (institution !== '' || gradYear !== '') {
      //TODO: Send the about me data to back end.
      setIsValid(true)
    }
    setShowModal(false)
  }

  useEffect(() => {
    if (institution !== '' || gradYear !== '') {
      setIsValid(true)
    }
  }, [institution, gradYear])

  const actionSheet = useRef()
  const optionArray = isValid ? ['Update', 'Cancel'] : ['Add', 'Cancel']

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
        onPress={index => {
          if (index === 0) {
            onUpdateAboutMe()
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
            onPress={updateAboutMe}
            disabled={!isValid}
            style={{
              height: 40,
              width: 60,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 10,
            }}>
            <Text
              style={{
                color: !isValid ? theme.colors.disabled : 'black',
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
          }}>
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
          <TextInput
            placeholder="Graduation year"
            value={gradYear}
            multiline={true}
            onChangeText={setGradYear}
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
            }}
          />
        </View>
      </Modal>
    </WorkEducationContainer>
  )
}

export default EducationModal
