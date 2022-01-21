import React from 'react'
import { useState } from 'react'
import { KeyboardAvoidingView } from 'react-native'
// import { manualKeyboardOffset } from '../../utils/keyboard-offset'
import { InputChatProps } from './InputChat.props'
import {
  InputChatButton,
  InputChatButtonTitle,
  InputChatContainer,
  InputChatField,
  InputChatFieldContainer,
} from './InputChat.styled'

const InputChat = ({ manualKeyboard, onSend }: InputChatProps) => {
  const [message, setMessage] = useState<string>('')
  const handleSend = () => {
    onSend(message)
    setMessage('')
  }
  return manualKeyboard ? (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior="position"
      // keyboardVerticalOffset={manualKeyboardOffset()}
    >
      <InputChatContainer>
        <InputChatFieldContainer>
          <InputChatField
            placeholder="Send a message"
            value={message}
            multiline
            onChangeText={(msg) => setMessage(msg)}
          />
        </InputChatFieldContainer>
        <InputChatButton
          disabled={message === '' ? true : false}
          onPress={handleSend}>
          <InputChatButtonTitle disabled={message === '' ? true : false}>
            Send
          </InputChatButtonTitle>
        </InputChatButton>
      </InputChatContainer>
    </KeyboardAvoidingView>
  ) : (
    <InputChatContainer>
      <InputChatFieldContainer>
        <InputChatField
          placeholder="Send a message"
          value={message}
          multiline
          onChangeText={(msg) => setMessage(msg)}
        />
      </InputChatFieldContainer>
      <InputChatButton
        disabled={message === '' ? true : false}
        onPress={handleSend}>
        <InputChatButtonTitle disabled={message === '' ? true : false}>
          Send
        </InputChatButtonTitle>
      </InputChatButton>
    </InputChatContainer>
  )
}

export default InputChat
