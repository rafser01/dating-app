import React, { useState, useCallback, useEffect } from 'react'
import {
  MessageListContainer,
  MessageListSentText,
  MessageListSentContainer,
} from './MessageList.styled'

import { GiftedChat, IMessage, Day } from 'react-native-gifted-chat'
import { typography } from '../../../../theme'
import MessageBubble from '../../../../components/MessageBubble'

const MessageList = ({
  previousMessages,
  id,
}: {
  previousMessages: IMessage[]
  id: number
}) => {
  const [messages, setMessages] = useState<IMessage[]>(previousMessages)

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
        alwaysShowSend={false}
        messages={messages}
        onSend={(messages: IMessage[]) => onSend(messages)}
        user={{
          _id: id,
        }}
        renderDay={props => (
          <Day
            {...props}
            textStyle={{ fontFamily: typography.alata, fontWeight: 'bold' }}
          />
        )}
        renderBubble={props => <MessageBubble {...props} />}
        renderChatFooter={() =>
          messages[0].user._id === id && (
            <MessageListSentContainer>
              <MessageListSentText>Sent</MessageListSentText>
            </MessageListSentContainer>
          )
        }
      />
    </MessageListContainer>
  )
}

export default MessageList
