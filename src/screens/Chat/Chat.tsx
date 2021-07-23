import React from 'react'
import { View } from 'react-native'
import { GiftedChat, InputToolbar } from 'react-native-gifted-chat'
import { ChatSendButton, ChatSendButtonText } from './Chat.styled'
import { useTheme } from 'styled-components'
import { keyboardOffset } from '../../utils/keyboard-offset'

const ChatScreen = () => {
  const theme = useTheme()
  return (
    <View style={{ flex: 1 }}>
      <GiftedChat
        messages={[]}
        placeholder={'Send a message'}
        alwaysShowSend
        onSend={messages => console.log(`messages`, messages)}
        bottomOffset={keyboardOffset()}
        renderInputToolbar={props => (
          <InputToolbar
            {...props}
            containerStyle={{
              borderTopWidth: 0.25,
              borderTopColor: theme.colors.divider,
              justifyContent: 'center',
              height: 60,
            }}
            primaryStyle={{ height: '100%', paddingBottom: 1.8 }}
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
