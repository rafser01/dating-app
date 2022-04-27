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
import { useQueryClient, useMutation } from 'react-query'
import {
  TouchableOpacity,
  View,
  Image as Img,
  KeyboardAvoidingView,
  Platform,
} from 'react-native'
import { useTheme } from 'styled-components'

import { updateUserProfile } from '../../fetchers/users'
import { TUser, TUserUpdateRequest } from '../../fetchers/users.types'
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
  AMPLITUDE_PICK_NOTIFICATION_PREFERENCE,
} from '../../constants/amplitude'
import Text from '../Text'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import XIcon from '../../assets/icons/x-icon.png'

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

  const [showNotifation, setShowNotification] = useState<boolean>(false)

  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: (response: TUser) => {
        Amplitude.setUserPropertiesAsync({
          notifications: response?.push_enabled_new_messages,
        })
        Amplitude.logEventWithPropertiesAsync(
          AMPLITUDE_PICK_NOTIFICATION_PREFERENCE,
          {
            notifications: response?.push_enabled_new_messages,
          }
        )
      },
    }
  )

  useEffect(() => {
    if (conversationUser) {
      const enabled = conversationUser?.push_enabled_new_messages
      !enabled && setShowNotification(true)
    }
  }, [conversationUser])

  const onRequestClose = () => {
    setShowNotification(false)
  }

  const onActivateNotifications = async () => {
    setShowNotification(false)
    await mutateUpdateUserProfile({
      push_enabled_new_messages: true,
    })
  }

  return (
    <MessageListContainer>
      {showNotifation && (
        <View
          style={{
            backgroundColor: '#CBC3E3',
            height: SCREEN_HEIGHT * 0.2,
            minHeight: 200,
            flexDirection: 'column',
            alignItems: 'center',
            padding: 10,
          }}>
          <TouchableOpacity
            onPress={onRequestClose}
            style={{ alignSelf: 'flex-end', right: 10, top: 10 }}>
            <Img source={XIcon} style={{ width: 18, height: 18 }} />
          </TouchableOpacity>
          <Text weight="bold" size={16}>
            See when {conversationUser?.first_name} replies
          </Text>
          <Text
            weight="bold"
            color="gray"
            align="center"
            style={{
              marginHorizontal: SCREEN_WIDTH * 0.1,
              marginVertical: 15,
            }}>
            Turn on notifications so you know right away when{' '}
            {conversationUser?.gender === 'FEMALE' ? 'she' : 'he'} messages you
          </Text>
          <TouchableOpacity
            onPress={onActivateNotifications}
            style={{
              backgroundColor: '#842BD7',
              borderRadius: 25,
              height: 40,
              width: SCREEN_WIDTH * 0.5,
              alignItems: 'center',
              justifyContent: 'center',
              alignSelf: 'center',
              marginVertical: 10,
            }}>
            <Text size={16} color="white" font="nats">
              ENABLE PUSH NOTIFICATIONS
            </Text>
          </TouchableOpacity>
        </View>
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
            await onRequestClose()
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
