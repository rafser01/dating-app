import React, { useRef, useState } from 'react'
import {
  KeyboardAvoidingView,
  Modal,
  TextInput,
  Text,
  Pressable,
} from 'react-native'
import ActionSheet from 'react-native-actionsheet'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { IconButton } from 'react-native-paper'

import Margin from '../Margin'
import { theme } from '../../theme'
import { AboutMeContainer, AboutMeContainerText } from './AboutMeModal.styled'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { manualKeyboardOffset } from '../../utils/keyboard-offset'

const AboutMeModal = () => {
  const { top } = useSafeAreaInsets()

  const [isValid, setIsValid] = useState<boolean>(false)
  const [showModal, setShowModal] = useState<boolean>(false)
  const [aboutMe, setAboutMe] = useState<string | undefined>('')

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

  const actionSheet = useRef<ActionSheet>(null)
  const optionArray = ['Update', 'Cancel']

  const showActionSheet = () => {
    actionSheet?.current.show()
  }

  return (
    <AboutMeContainer valid={isValid} onPress={showActionSheet}>
      <AboutMeContainerText valid={isValid}>
        {aboutMe || 'A little about you...'}
      </AboutMeContainerText>

      <ActionSheet
        ref={actionSheet}
        title="Would you like to update your about me?"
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
              padding: 20,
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
              }}>
              Done
            </Text>
          </Pressable>
        </KeyboardAvoidingView>
      </Modal>
    </AboutMeContainer>
  )
}

export default AboutMeModal
