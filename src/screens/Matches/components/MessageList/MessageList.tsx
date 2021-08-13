import React, { useState, useCallback } from 'react'
import { MessageListContainer } from './MessageList.styled'

import {
  GiftedChat,
  IMessage,
  Day,
  User,
  GiftedChatProps,
} from 'react-native-gifted-chat'
import { typography } from '../../../../theme'
import MessageBubble from '../../../../components/MessageBubble'
import InputChat from '../../../../components/InputChat'
import { ChatSendButton, ChatSendButtonText } from '../../../Chat/Chat.styled'
import { giftedKeyboardOffset } from '../../../../utils/keyboard-offset'
import { useEffect } from 'react'
import { useSendbirdContext } from '../../../../contexts/senbird'
import { useConversationContext } from '../../../../contexts/conversation'
import formatMessages from '../../../../utils/format-messages'

type Props = {
  previousMessages: IMessage[]
  id: string
}

const MessageList = ({ previousMessages, id }: Props) => {
  const [messages, setMessages] = useState<IMessage[]>(previousMessages)
  const {
    sendMessage,
    channels,
    currentChannel,
    fetchMessages,
    messages: listMessage,
  } = useSendbirdContext()
  const { getConversations } = useConversationContext()

  useEffect(() => {
    if (currentChannel && listMessage && listMessage[currentChannel]) {
      const formatMsgs = formatMessages(listMessage[currentChannel])
      setMessages(formatMsgs)
    }
  }, [listMessage])

  const onSend = useCallback((message: string, user: User) => {
    const newMsg = {
      _id: Date.now(),
      text: message,
      createdAt: Date.now(),
      user,
    }
    setMessages(
      previousMessages =>
        previousMessages && GiftedChat.append(previousMessages, [newMsg])
    )

    if (currentChannel) {
      sendMessage({ message, channelUrl: currentChannel })
      fetchMessages(channels[currentChannel])
      getConversations()
    }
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
        user={{ _id: id }}
        renderDay={props => (
          <Day
            {...props}
            textStyle={{ fontFamily: typography.alata, fontWeight: 'bold' }}
          />
        )}
        renderBubble={props => <MessageBubble {...props} />}
        renderInputToolbar={(props: GiftedChatProps) => (
          <InputChat
            onSend={(message: string) =>
              props.user && onSend(message, props.user)
            }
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
