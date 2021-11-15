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
import * as Amplitude from 'expo-analytics-amplitude'
import { AMPLITUDE_MESSAGE_SENT_EVENT } from '../../../../constants/amplitude'
import { Avatar } from 'react-native-paper'

type Props = {
  previousMessages: IMessage[]
  id: string
}

const MessageList = ({ previousMessages = [], id }: Props) => {
  const [messages, setMessages] = useState<IMessage[]>(previousMessages)
  const {
    sendMessage,
    channels,
    currentChannel,
    messages: messagesList,
  } = useSendbirdContext()
  const { getConversations, selectedAvatar } = useConversationContext()

  useEffect(() => {
    if (currentChannel && messagesList[currentChannel]) {
      const formatMsgs = formatMessages(messagesList[currentChannel])
      setMessages(formatMsgs)
    }
    if (previousMessages) {
      setMessages(previousMessages)
    }
  }, [currentChannel && messagesList[currentChannel], previousMessages])

  const handleSend = useCallback(
    async (message: string, user: User) => {
      if (currentChannel) {
        const newMsg = {
          _id: new Date().toISOString(),
          text: message,
          createdAt: Date.now(),
          user,
        }
        setMessages(previousMessages =>
          GiftedChat.append(previousMessages, [newMsg])
        )
        sendMessage({ message, channelUrl: currentChannel })
        const channel = channels[currentChannel]
        if (channel) await getConversations()
      }
      await Amplitude.logEventAsync(AMPLITUDE_MESSAGE_SENT_EVENT)
    },
    [channels, currentChannel]
  )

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
        renderAvatar={() => {
          if (selectedAvatar) {
            return (
              <Avatar.Image
                size={60}
                source={{
                  uri: selectedAvatar,
                }}
              />
            )
          }
        }}
        renderBubble={props => <MessageBubble {...props} />}
        renderInputToolbar={(props: GiftedChatProps) => (
          <InputChat
            onSend={(message: string) =>
              props.user && handleSend(message, props.user)
            }
          />
        )}
        renderSend={({ text }) => (
          <ChatSendButton>
            <ChatSendButtonText text={text}>Send</ChatSendButtonText>
          </ChatSendButton>
        )}
      />
    </MessageListContainer>
  )
}

export default MessageList
