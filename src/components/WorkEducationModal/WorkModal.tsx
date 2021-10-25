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

const WorkModal = () => {
  const { top } = useSafeAreaInsets()

  const [isValid, setIsValid] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [jobTitle, setJobTitle] = useState('')
  const [company, setCompany] = useState('')

  const onUpdateAboutMe = () => {
    setShowModal(!showModal)
  }
  const onRequestClose = () => {
    if (jobTitle !== '' || company !== '') {
      //TODO: Send the about me data to back end.
      setIsValid(true)
    }
    setShowModal(!showModal)
  }
  const updateAboutMe = () => {
    if (jobTitle !== '' || company !== '') {
      //TODO: Send the about me data to back end.
      setIsValid(true)
    }
    setShowModal(false)
  }

  useEffect(() => {
    if (jobTitle !== '' || company !== '') {
      setIsValid(true)
    }
  }, [jobTitle, company])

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
          {(jobTitle && company && `${jobTitle} at ${company}`) || 'Add job'}
        </WorkEducationContainerText>
        <IconRightButton source={RightIcon} />
      </View>

      <ActionSheet
        ref={actionSheet}
        title={
          isValid
            ? 'Would you like to update your job title?'
            : 'Would you like to add your job title?'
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
            Add job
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
            placeholder="Your title"
            value={jobTitle}
            multiline={true}
            onChangeText={setJobTitle}
            style={{
              height: 40,
              width: SCREEN_WIDTH * 0.9,
              marginHorizontal: SCREEN_WIDTH * 0.05,
              backgroundColor: 'white',
              paddingVertical: 10,
              paddingHorizontal: 20,
              borderRadius: 20,
              color: 'blackCEO',
              fontSize: 16,
              marginVertical: 20,
            }}
          />
          <TextInput
            placeholder="Company (or just industry)"
            value={company}
            multiline={true}
            onChangeText={setCompany}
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

export default WorkModal
