import React from 'react'
import { useState } from 'react'
import { KeyboardAvoidingView, Platform } from 'react-native'

import { InputChatProps } from './InputChat.props'
import {
  InputChatButton,
  InputChatButtonTitle,
  InputChatContainer,
  InputChatField,
  InputChatFieldContainer,
} from './InputChat.styled'

const InputChat = ({ onSend }: InputChatProps) => {
  const [message, setMessage] = useState<string>('')
  const handleSend = () => {
    onSend(message)
    setMessage('')
  }
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{
        flex: 1,
      }}>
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
  )
}

export default InputChat
