import React, { useState, useCallback, useEffect } from 'react'
// import { Avatar } from 'react-native-paper'
import * as Amplitude from 'expo-analytics-amplitude'
import {
  GiftedChat,
  IMessage,
  Day,
  User,
  GiftedChatProps,
} from 'react-native-gifted-chat'
import { useQueryClient, useMutation, useQuery } from 'react-query'

import { pushNotificationNewMessage, getMe } from '../../fetchers/users'
import {
  TPushNotificationNewMessageRequest,
  TUser,
} from '../../fetchers/users.types'
import { typography } from '../../theme'
import MessageBubble from '../../components/MessageBubble'
import InputChat from '../../components/InputChat'
import { giftedKeyboardOffset } from '../../utils/keyboard-offset'
import { useSendbirdContext } from '../../contexts/senbird'
import formatMessages from '../../utils/format-messages'
import Image from '../../components/Image'

import {
  MessageListContainer,
  ChatSendButton,
  ChatSendButtonText,
} from './MessageList.styled'
import { AMPLITUDE_MESSAGE_SENT_EVENT } from '../../constants/amplitude'

type Props = {
  previousMessages: IMessage[]
  id: string
  avatarUrl: string | null
}

const MessageList = ({ previousMessages = [], id, avatarUrl }: Props) => {
  const queryClient = useQueryClient()

  const { data: authUser } = useQuery<TUser, Error>(['Me'], () => getMe())

  const [messages, setMessages] = useState<IMessage[]>(previousMessages)
  const {
    sendMessage,
    // fetchMessages,
    channels,
    currentChannel,
    messages: messagesList,
  } = useSendbirdContext()

  const { mutate: mutatePushNotificationNewMessage } = useMutation(
    (body: TPushNotificationNewMessageRequest) =>
      pushNotificationNewMessage(body)
  )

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
        setMessages((previousMessages) =>
          GiftedChat.append(previousMessages, [newMsg])
        )
        sendMessage({ message, channelUrl: currentChannel })
        Amplitude.logEventWithPropertiesAsync(AMPLITUDE_MESSAGE_SENT_EVENT, {
          sender: authUser,
          recipient: user,
        })
        const channel = channels[currentChannel]
        if (channel) {
          queryClient.invalidateQueries(['Conversations'])
        }
      }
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
        renderDay={(props) => (
          <Day
            {...props}
            textStyle={{ fontFamily: typography.alata, fontWeight: 'bold' }}
          />
        )}
        renderAvatar={() => {
          if (avatarUrl) {
            return (
              <Image
                url={avatarUrl}
                style={{
                  width: 45,
                  height: 45,
                  borderRadius: 45,
                }}
                loaderStyle={{
                  marginLeft: 15,
                  marginTop: 15,
                }}
              />
            )
          }
        }}
        renderBubble={(props) => <MessageBubble {...props} />}
        renderInputToolbar={(props: GiftedChatProps) => (
          <InputChat
            onSend={async (message: string) => {
              if (!props.user) {
                return
              }
              await handleSend(message, props.user)
              await mutatePushNotificationNewMessage({
                user_id: props.user._id as string,
              })
            }}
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
