import React, { useState, useCallback } from 'react'
import { MessageListContainer } from './MessageList.styled'
import { GiftedChat, IMessage, Day } from 'react-native-gifted-chat'
import { typography } from '../../../../theme'
import MessageBubble from '../../../../components/MessageBubble'
import InputChat from '../../../../components/InputChat'
import { ChatSendButton, ChatSendButtonText } from '../../../Chat/Chat.styled'
import { giftedKeyboardOffset } from '../../../../utils/keyboard-offset'
import { useEffect } from 'react'

type Props = {
  previousMessages: IMessage[]
  id: string
}

const MessageList = ({ previousMessages, id }: Props) => {
  const [messages, setMessages] = useState<IMessage[]>(previousMessages)

  useEffect(() => {
    setMessages(previousMessages)
  }, [previousMessages])

  const onSend = useCallback((messages = []) => {
    setMessages(previousMessages =>
      GiftedChat.append(previousMessages, messages)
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
        messages={messages}
        onSend={onSend}
        user={{ _id: id }}
        renderDay={props => (
          <Day
            {...props}
            textStyle={{ fontFamily: typography.alata, fontWeight: 'bold' }}
          />
        )}
        renderBubble={props => <MessageBubble {...props} />}
        renderInputToolbar={() => (
          <InputChat
            onSend={(message: string) => console.log(`message`, message)}
          />
        )}
        renderSend={({ text }) => {
          return (
            <ChatSendButton>
              <ChatSendButtonText text={text}>Send</ChatSendButtonText>
            </ChatSendButton>
          )
        }}
      />
    </MessageListContainer>
  )
}

export default MessageList
