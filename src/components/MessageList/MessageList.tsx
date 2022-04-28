import React, { useState, useCallback, useEffect } from 'react'
import * as Amplitude from 'expo-analytics-amplitude'
import {
  GiftedChat,
  IMessage,
  Day,
  User,
  Send,
  InputToolbar,
} from 'react-native-gifted-chat'
import { useQueryClient } from 'react-query'
import { KeyboardAvoidingView, Platform } from 'react-native'
import { useTheme } from 'styled-components'

import { TUser } from '../../fetchers/users.types'
import { typography } from '../../theme'
import MessageBubble from '../../components/MessageBubble'
import { giftedKeyboardOffset } from '../../utils/keyboard-offset'
import { useSendbirdContext } from '../../contexts/senbird'
import formatMessages from '../../utils/format-messages'
import Image from '../../components/Image'

import { MessageListContainer } from './MessageList.styled'
import {
  AMPLITUDE_SEND_MESSAGE,
  AMPLITUDE_CONVERSATION,
} from '../../constants/amplitude'

import NotificationAlert from './components/NotificationAlert'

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
  const theme = useTheme()
  const [showNotifation, setShowNotification] = useState<boolean>(false)

  const [messages, setMessages] = useState<IMessage[]>(previousMessages)
  const {
    sendMessage,
    channels,
    currentChannel,
    messages: messagesList,
  } = useSendbirdContext()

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
        sendMessage({
          message,
          channelUrl: currentChannel,
          recipientUserId: conversationUser.id,
        })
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
          await channel.markAsRead()
        }
      }
    },
    [channels, currentChannel]
  )

  useEffect(() => {
    if (authUser) {
      setShowNotification(!authUser.push_enabled_new_messages)
    }
  }, [authUser])

  return (
    <MessageListContainer>
      {showNotifation && (
        <NotificationAlert
          onClose={() => setShowNotification(false)}
          conversationUser={conversationUser}
        />
      )}
      <GiftedChat
        scrollToBottom
        isTyping
        infiniteScroll
        placeholder={'Send a message'}
        alwaysShowSend
        bottomOffset={
          Platform.OS === 'ios' ? giftedKeyboardOffset() : undefined
        }
        onSend={(messages: IMessage[]) => {
          messages.forEach(async (message: IMessage) => {
            if (!message.user) {
              return
            }
            await handleSend(message.text, message.user)
            onRequestClose()
          })
        }}
        messages={
          conversationUser.deleted
            ? [
                {
                  text: `${conversationUser.first_name} has deleted their account`,
                  _id: authUser.id,
                  user: {
                    _id: conversationUser.id,
                    name: conversationUser.first_name || undefined,
                  },
                  createdAt: Date.now(),
                },
                ...messages,
              ]
            : messages
        }
        user={{
          _id: authUser.id,
        }}
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        renderDay={(props: any) => (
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
        renderBubble={(props: never) => <MessageBubble {...props} />}
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        renderSend={(props: any) => (
          <Send
            {...props}
            textStyle={{
              color: conversationUser.deleted ? 'gray' : theme.colors.primary,
            }}
            label={'Send'}
            disabled={conversationUser.deleted}
          />
        )}
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        renderInputToolbar={(props: any) => {
          if (conversationUser.deleted) {
            return null
          }
          return <InputToolbar {...props} />
        }}
        minComposerHeight={conversationUser.deleted ? 0 : undefined}
        maxComposerHeight={conversationUser.deleted ? 0 : undefined}
        minInputToolbarHeight={conversationUser.deleted ? 0 : undefined}
      />
      {Platform.OS === 'android' && (
        <KeyboardAvoidingView
          behavior="padding"
          keyboardVerticalOffset={150}></KeyboardAvoidingView>
      )}
    </MessageListContainer>
  )
}

export default MessageList
