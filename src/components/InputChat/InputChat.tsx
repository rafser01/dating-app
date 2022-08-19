import React from 'react'
import { useState } from 'react'
import { translate } from '../../i18n'

import { InputChatProps } from './InputChat.props'
import {
  InputChatButton,
  InputChatButtonTitle,
  InputChatContainer,
  InputChatField,
  InputChatFieldContainer,
} from './InputChat.styled'

const InputChat = ({ onSend, isSendVisible }: InputChatProps) => {
  const [message, setMessage] = useState<string>('')

  const handleSend = () => {
    onSend(message)
    setMessage('')
  }

  return (
    <InputChatContainer>
      <InputChatFieldContainer>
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
      )}
    </InputChatContainer>
  )
}

export default InputChat
