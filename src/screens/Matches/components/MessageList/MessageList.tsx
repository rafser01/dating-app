import React, { useState, useCallback } from 'react'
import { MessageListContainer } from './MessageList.styled'

import { GiftedChat, IMessage, Day } from 'react-native-gifted-chat'
import { typography } from '../../../../theme'
import MessageBubble from '../../../../components/MessageBubble'
import InputChat from '../../../../components/InputChat'
import { ChatSendButton, ChatSendButtonText } from '../../../Chat/Chat.styled'
import { giftedKeyboardOffset } from '../../../../utils/keyboard-offset'
import { useEffect } from 'react'

const MessageList = ({
  previousMessages,
  id,
}: {
  previousMessages: IMessage[] | null
  id?: string
}) => {
  const [messages, setMessages] = useState<IMessage[] | null | []>(
    previousMessages
  )
  useEffect(() => {
    setMessages(previousMessages)
  }, [previousMessages])

  const onSend = useCallback((messages = []) => {
    setMessages(
      previousMessages =>
        previousMessages && GiftedChat.append(previousMessages, messages)
    )
  }, [])

  return (
    <MessageListContainer>
      <GiftedChat
        scrollToBottom
        infiniteScroll
        placeholder={'Send a message'}
        alwaysShowSend
        bottomOffset={giftedKeyboardOffset()}
        messages={messages ? messages : []}
        onSend={(messages: IMessage[]) => onSend(messages)}
        user={{
          _id: id ? id : '',
        }}
        renderDay={props => (
          <Day
            {...props}
            textStyle={{ fontFamily: typography.alata, fontWeight: 'bold' }}
          />
        )}
        renderBubble={props => <MessageBubble {...props} />}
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
    </MessageListContainer>
  )
}

export default MessageList
