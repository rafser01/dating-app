import React from 'react'
import { View } from 'react-native'
import { GiftedChat } from 'react-native-gifted-chat'
import { ChatSendButton, ChatSendButtonText } from './Chat.styled'
import { giftedKeyboardOffset } from '../../utils/keyboard-offset'
import InputChat from '../../components/InputChat'

const ChatScreen = () => {
  return (
    <View style={{ flex: 1 }}>
      <GiftedChat
        messages={[]}
        placeholder={'Send a message'}
        alwaysShowSend
        bottomOffset={giftedKeyboardOffset()}
        renderInputToolbar={props => (
          <InputChat
            onSend={(message: string) => console.log(`message`, message)}
          />
        )}
        renderSend={sendProps => {
          return (
            <ChatSendButton>
              <ChatSendButtonText text={sendProps.text}>
                Send
              </ChatSendButtonText>
            </ChatSendButton>
          )
        }}
      />
    </View>
  )
}

export default ChatScreen
