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
import { useQueryClient, useMutation } from 'react-query'

import { pushNotificationNewMessage } from '../../fetchers/users'
import {
  TPushNotificationNewMessageRequest,
  TUser,
} from '../../fetchers/users.types'
import { typography } from '../../theme'
import MessageBubble from '../../components/MessageBubble'
import { giftedKeyboardOffset } from '../../utils/keyboard-offset'
import { useSendbirdContext } from '../../contexts/senbird'
import formatMessages from '../../utils/format-messages'
import Image from '../../components/Image'

import {
  MessageListContainer,
  ChatSendButton,
  ChatSendButtonText,
} from './MessageList.styled'
import {
  AMPLITUDE_SEND_MESSAGE,
  AMPLITUDE_CONVERSATION,
} from '../../constants/amplitude'
import InputItem from '../InputItem'

type Props = {
  previousMessages: IMessage[]
  authUser: TUser
  conversationUser: TUser
}

const MessageList = ({
  previousMessages = [],
  authUser,
  conversationUser,
}: Props) => {
  const queryClient = useQueryClient()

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
        Amplitude.logEventWithPropertiesAsync(AMPLITUDE_SEND_MESSAGE, {
          mode: conversationUser.match_mode,
          location: conversationUser.location,
        })
        if (messages.length == 4) {
          Amplitude.logEventWithPropertiesAsync(AMPLITUDE_CONVERSATION, {
            mode: conversationUser.match_mode,
            location: conversationUser.location,
          })
        }
        const channel = channels[currentChannel]
        if (channel) {
          queryClient.invalidateQueries(['Conversations'])
          channel.markAsRead()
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
        user={{ _id: authUser.id }}
        renderDay={(props) => (
          <Day
            {...props}
            textStyle={{ fontFamily: typography.alata, fontWeight: 'bold' }}
          />
        )}
        renderAvatar={() => {
          if (conversationUser.avatar_url) {
            return (
              <Image
                url={conversationUser.avatar_url}
                style={{
                  width: 35,
                  height: 35,
                  borderRadius: 20,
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
          <InputItem
            onSend={async (message: string) => {
              if (!props.user) {
                return
              }
              await handleSend(message, props.user)
              await mutatePushNotificationNewMessage({
                user_id: conversationUser.id,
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
