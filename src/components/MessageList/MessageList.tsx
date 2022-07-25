import React, { useState, useEffect } from 'react'
import {
  GiftedChat,
  IMessage,
  User,
  Send,
  InputToolbar,
  DayProps,
} from 'react-native-gifted-chat'
import { useQuery } from 'react-query'
import { Alert, Platform } from 'react-native'
import { useTheme } from 'styled-components'

import { MessageListShimmer } from './Shimmer'
import { format, isToday, isYesterday } from 'date-fns'

import { registerForPushNotificationsAsync } from '../../utils/push-notifications'
import { getUserProfile } from '../../fetchers/users'
import { TUser } from '../../fetchers/users.types'
import { typography } from '../../theme'
import MessageBubble from '../../components/MessageBubble'
import { giftedKeyboardOffset } from '../../utils/keyboard-offset'
import {
  SendbirdIncomingMessage,
  useSendbirdContext,
} from '../../contexts/senbird'
import formatMessages from '../../utils/format-messages'
import Image from '../../components/Image'

import {
  DateView,
  DayText,
  MessageListContainer,
  TimeText,
} from './MessageList.styled'
import { TConversation } from '../../fetchers/conversations.types'

import NotificationAlert from './components/NotificationAlert'
import { captureException } from '../../utils/sentry'
import { SENTRY_LOG } from '../../constants/sentryLog'
import { ONE_HOUR_IN_MS } from '../../constants'
import { sendbird } from '../../../App'
import { useSelector } from 'react-redux'
import { RootState } from '../../store'

type Props = {
  // previousMessages: SendbirdIncomingMessage[]
  authUser: TUser
  conversation: TConversation
}

const MessageList = ({
  // previousMessages = [],
  authUser,
  conversation,
}: Props) => {
  const theme = useTheme()
  const pushToken = registerForPushNotificationsAsync()
  const [showNotifation, setShowNotification] = useState<boolean>(false)

  const conversationUserChat = conversation.members.find(
    (member) => member.user_id !== authUser?.id
  )
  const { data: conversationUser, isLoading } = useQuery<TUser, Error>(
    ['UserProfile', conversationUserChat?.user_id],
    () => getUserProfile(conversationUserChat?.user_id || ''),
    {
      enabled: !!conversationUserChat,
    }
  )
  const {
    setUser,
    setConversations,
    sendMessageByChannel,
    saveMessages,
    fetchMessagesByChannelUrl,
    markAsRead,
    initSendBird,
  } = useSendbirdContext()

  const {
    messages: messagesList,
    conversations,
    isSendBirdConnected,
  } = useSelector((state: RootState) => state.matches)

  const [messages, setConversationMessages] = useState<
    IMessage[] | SendbirdIncomingMessage[]
  >(formatMessages(messagesList[conversation?.channel_url]) || [])
  useEffect(() => {
    if (conversation?.channel_url) {
      const channelHandler = new sendbird.ChannelHandler()
      //**_channel, _message */
      channelHandler.onMessageReceived = async () => {
        const listMessages = await fetchMessagesByChannelUrl(
          conversation?.channel_url
        )
        saveMessages(conversation?.channel_url, listMessages)
      }
      sendbird.addChannelHandler(conversation?.channel_url, channelHandler)
    }
  }, [conversation?.channel_url])

  const isDeleted =
    !conversationUserChat || (conversationUser && conversationUser.deleted)

  useEffect(() => {
    if (messagesList[conversation.channel_url]) {
      const formatMsgs = formatMessages(messagesList[conversation.channel_url])
      setConversationMessages(formatMsgs)
    }
  }, [
    messagesList[conversation.channel_url],
    messagesList[conversation?.channel_url]?.length,
  ])

  useEffect(() => {
    if (conversations) {
      setConversations(conversations)
    }
  }, [conversation?.sb_user_access_token])

  const handleSend = (message: string, user: User) => {
    if (!conversation) {
      captureException(
        new Error('conversation not found'),
        SENTRY_LOG.CONVERSATION_NOT_FOUND,
        ''
      )
      Alert.alert('Conversation not found')

      return
    }
    if (!conversationUser) {
      captureException(
        new Error('conversationUser not found'),
        SENTRY_LOG.CONVERSATION_USER_NOT_FOUND,
        ''
      )
      Alert.alert('Conversation user not found')

      return
    }
    if (!message) {
      return
    }
    const newMsg = {
      _id: new Date().toISOString(),
      text: message,
      createdAt: Date.now(),
      user,
    }
    const existingMsg = formatMessages(messagesList[conversation?.channel_url])
    existingMsg.unshift(newMsg)
    setConversationMessages(existingMsg)
    GiftedChat.append(existingMsg, [newMsg])
    sendMessageByChannel(conversation.channel_url, conversationUser, message)
  }

  useEffect(() => {
    if (authUser) {
      setShowNotification(!authUser.push_enabled_new_messages)
      setUser(authUser)
    }
  }, [authUser])

  useEffect(() => {
    if (conversation?.channel_url && isSendBirdConnected) {
      fetchMessagesByChannelUrl(conversation?.channel_url).then(() => {
        markAsRead(conversation?.channel_url)
      })
    } else if (!isSendBirdConnected) {
      conversations && setConversations(conversations)
      initSendBird()
      setTimeout(() => {
        fetchMessagesByChannelUrl(conversation?.channel_url)
      }, 2000)
    } else {
      if (conversations) {
        setConversations(conversations)
      }
    }
  }, [
    conversation?.channel_url,
    conversation?.last_message,
    isSendBirdConnected,
  ])

  return (
    <MessageListContainer>
      {showNotifation && conversationUser && !pushToken ? (
        <NotificationAlert
          onClose={() => setShowNotification(false)}
          conversationUser={conversationUser}
        />
      ) : null}

      {isLoading ? (
        <MessageListShimmer />
      ) : (
        <GiftedChat
          dateFormat="llll"
          scrollToBottom
          isTyping
          infiniteScroll
          placeholder={'Send a message'}
          alwaysShowSend
          bottomOffset={
            Platform.OS === 'ios' ? giftedKeyboardOffset() - 20 : undefined
          }
          onSend={(messages: IMessage[]) => {
            messages.forEach(async (message: IMessage) => {
              if (!message.user) {
                return
              }
              await handleSend(message.text, message.user)
              setShowNotification(false)
            })
          }}
          messages={
            isDeleted
              ? [
                  {
                    text: `${
                      conversationUser?.first_name || 'User'
                    } has deleted their account`,
                    _id: authUser.id,
                    user: {
                      _id: '',
                      name: conversationUser?.first_name || 'User',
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
          renderDay={(
            props: Readonly<DayProps<IMessage>> &
              Readonly<{
                children?: React.ReactNode
              }>
          ) => {
            const previousMessageDate = props.previousMessage
              ?.createdAt as number
            const messageDate = props.currentMessage?.createdAt as number

            const dayString = isToday(messageDate)
              ? 'Today, '
              : isYesterday(messageDate)
              ? 'Yesterday, '
              : format(messageDate, 'E, MMM do, ')
            const timeString = format(messageDate, 'hh:mm a')

            if (
              !previousMessageDate ||
              messageDate - previousMessageDate > ONE_HOUR_IN_MS
            ) {
              return (
                <DateView>
                  <DayText>{dayString}</DayText>
                  <TimeText>{timeString}</TimeText>
                </DateView>
              )
            }
          }}
          renderAvatar={() => {
            if (conversationUser?.avatar_url) {
              return (
                <Image
                  url={conversationUser?.avatar_url}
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
          renderSend={(props: any) =>
            isLoading ? null : (
              <Send
                {...props}
                textStyle={{
                  color: props.text
                    ? theme.colors.primary
                    : theme.colors.paragraph,
                  fontSize: 15,
                  fontWeight: 'normal',
                  fontFamily: typography.helvetica,
                }}
                label={'Send'}
              />
            )
          }
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          renderInputToolbar={(props: any) => {
            if (isDeleted) {
              return null
            }
            return <InputToolbar {...props} />
          }}
          minComposerHeight={isDeleted ? 0 : undefined}
          maxComposerHeight={isDeleted ? 0 : undefined}
          minInputToolbarHeight={isDeleted ? 0 : undefined}
        />
      )}
    </MessageListContainer>
  )
}

export default MessageList
