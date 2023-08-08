import React, { useEffect, useState } from 'react'
import { Keyboard } from 'react-native'
import KeyboardManager from 'react-native-keyboard-manager'

import { translate } from '../../i18n'

import { InputChatProps } from './InputChat.props'
import {
  InputChatButton,
  InputChatButtonTitle,
  InputChatContainer,
  InputChatField,
  InputChatFieldContainer,
} from './InputChat.styled'
import { CustomInputToolbar } from '../MessageList/components/CustomInputToolbar'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { palette } from '../../theme'
import { Box } from '../Box'
import { SCREEN_WIDTH } from '../../constants'

const InputChat = ({ onSend, isSendVisible }: InputChatProps) => {
  const [message, setMessage] = useState<string>('')

  const handleSend = () => {
    onSend(message)
    setMessage('')
  }
  useEffect(() => {
    const keyboardShowListener = Keyboard.addListener('keyboardDidShow', () => {
      console.log('show --- ')
      marginBottomSharedValue.value = withTiming(50, { duration: 500 })
    })
    const keyboardHideListener = Keyboard.addListener(
      'keyboardWillHide',
      () => {
        console.log('hide --- ')
        marginBottomSharedValue.value = withTiming(0, { duration: 500 })
      }
    )
    return () => {
      keyboardHideListener.remove()
      keyboardShowListener.remove()
    }
  }, [])
  const marginBottomSharedValue = useSharedValue(0)
  const container = useAnimatedStyle(() => ({
    marginBottom: marginBottomSharedValue.value,
  }))

  return (
    <Animated.View style={container}>
      {/* <InputChatFieldContainer>
        <InputChatField
          placeholder={translate('common.sendAMessage')}
          value={message}
          multiline
          onChangeText={(msg: string) => setMessage(msg)}
        />
      </InputChatFieldContainer>
      {isSendVisible && (
        <InputChatButton
          disabled={message === '' ? true : false}
          onPress={handleSend}>
          <InputChatButtonTitle disabled={message === '' ? true : false}>
            {translate('common.send')}
          </InputChatButtonTitle>
        </InputChatButton>
      )} */}
      <CustomInputToolbar
        source="profile"
        onTextChanged={setMessage}
        onSend={handleSend}
        props={{ text: message }}
        text={message}
      />
    </Animated.View>
  )
}

export default InputChat
