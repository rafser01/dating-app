import React from 'react'
import { View } from 'react-native'
import { GiftedChat } from 'react-native-gifted-chat'

import { ChatSendButton, ChatSendButtonText } from './Chat.styled'
import { SCREEN_HEIGHT } from '../../constants/layout'

const KEYBOARD_OFFSET = SCREEN_HEIGHT * 0.083
const ChatScreen = () => {
  return (
    <View style={{ flex: 1 }}>
      <GiftedChat
        messages={[]}
        placeholder={'Send a message'}
        alwaysShowSend
        onSend={messages => console.log(`messages`, messages)}
        bottomOffset={KEYBOARD_OFFSET}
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
