import React, { useRef, useState } from 'react'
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
import { manualKeyboardOffset } from '../../utils/keyboard-offset'
import RightIcon from '../../assets/icons/right-icon.png'

const EducationModal = () => {
  const { top } = useSafeAreaInsets()

  const [isValid, setIsValid] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [aboutMe, setAboutMe] = useState('')

  const onUpdateAboutMe = () => {
    setShowModal(!showModal)
  }
  const onRequestClose = () => {
    if (aboutMe !== '') {
      //TODO: Send the about me data to back end.
      setIsValid(true)
    }
    setShowModal(!showModal)
  }
  const updateAboutMe = () => {
    if (aboutMe !== '') {
      //TODO: Send the about me data to back end.
      setIsValid(true)
    }
    setShowModal(false)
  }

  const actionSheet = useRef()
  const optionArray = ['Update', 'Cancel']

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
          {aboutMe || 'Add education'}
        </WorkEducationContainerText>
        <IconRightButton source={RightIcon} />
      </View>

      <ActionSheet
        ref={actionSheet}
        title="Would you like to update your education?"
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
        <TouchableOpacity onPress={onRequestClose}>
          <IconButton
            icon="arrow-left"
            color={theme.colors.primary}
            size={24}
            onPress={onRequestClose}
          />
        </TouchableOpacity>
        <KeyboardAvoidingView
          style={{
            flex: 1,
            marginHorizontal: SCREEN_WIDTH * 0.05,
          }}
          behavior="height"
          keyboardVerticalOffset={manualKeyboardOffset()}>
          <TextInput
            value={aboutMe}
            multiline={true}
            onChangeText={setAboutMe}
            style={{
              height: SCREEN_HEIGHT * 0.3,
              width: SCREEN_WIDTH * 0.9,
              backgroundColor: theme.colors.primary,
              padding: 10,
              borderRadius: 20,
              color: 'white',
              fontSize: 16,
            }}
          />
          <Pressable
            onPress={updateAboutMe}
            style={{
              height: 40,
              width: 80,
              alignItems: 'center',
              justifyContent: 'center',
              marginVertical: 20,
              marginLeft: 'auto',
              borderRadius: 10,
            }}>
            <Text
              style={{
                color: theme.colors.primary,
                fontWeight: 'bold',
                fontSize: 16,
                fontFamily: theme.typography.nats,
              }}>
              Done
            </Text>
          </Pressable>
        </KeyboardAvoidingView>
      </Modal>
    </WorkEducationContainer>
  )
}

export default EducationModal
