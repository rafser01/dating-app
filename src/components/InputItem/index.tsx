import React from 'react'
import { useState } from 'react'
import {
  KeyboardAvoidingView,
  Platform,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'
import { InputChatProps } from '../InputChat/InputChat.props'
import {
  InputChatButton,
  InputChatButtonTitle,
  InputChatContainer,
  InputChatField,
  InputChatFieldContainer,
} from '../InputChat/InputChat.styled'
import styles from './styles'

const InputItem = ({ manualKeyboard, onSend }: InputChatProps) => {
  const [message, setMessage] = useState<string>('')
  const handleSend = () => {
    onSend(message)
    setMessage('')
  }
  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={100}>
      <View style={styles.container}>
        <View style={styles.mainContainer}>
          <TextInput
            placeholder={'Send a message'}
            style={styles.textInput}
            multiline
            value={message}
            onChangeText={setMessage}
          />
          <InputChatButton
            disabled={message === '' ? true : false}
            style={{ marginRight: 10 }}
            onPress={handleSend}>
            <InputChatButtonTitle disabled={message === '' ? true : false}>
              Send
            </InputChatButtonTitle>
          </InputChatButton>
        </View>
      </View>
    </KeyboardAvoidingView>
  )
}

export default InputItem
