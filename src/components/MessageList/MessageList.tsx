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
import { useSendbirdContext } from '../../contexts/senbird'
import formatMessages from '../../utils/format-messages'
import Image from '../../components/Image'

import {
  DateView,
  DayText,
  MessageListContainer,
  TimeText,
} from './MessageList.styled'
import {
  TConversation,
  TConversationResponse,
} from '../../fetchers/conversations.types'

import NotificationAlert from './components/NotificationAlert'
import { getConversations } from '../../fetchers/conversations'
import { captureException } from '../../utils/sentry'
import { SENTRY_LOG } from '../../constants/sentryLog'
import { GRADE_MESSAGE_ID, ONE_HOUR_IN_MS } from '../../constants'
import { Matches } from '../../fetchers/matches/Maches.props'
import { getMatch } from '../../fetchers/matches'
import { TUserQuote } from '../../fetchers/user_quotes.types'
import { getUserQuotes } from '../../fetchers/user_quotes'
import { LikedComponent } from './components/Liked.component'
import _ from 'lodash'

type Props = {
  previousMessages: IMessage[]
  authUser: TUser
  conversation: TConversation
}

const MessageList = ({
  previousMessages = [],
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
  const { data: userQuotesData } = useQuery<TUserQuote[], Error>(
    ['UserQuotes', authUser.id],
    () => getUserQuotes(authUser.id)
  )
  const {
    data: matches,
    isLoading: isMatchDataLoading,
    isError: isMatchError,
    error: getMatchError,
  } = useQuery<Matches, Error>(
    ['Matches', conversation.channel_url],
    () => getMatch(conversation?.channel_url),
    {
      enabled: !!conversation?.channel_url,
    }
  )

  useEffect(() => {
    if (isMatchDataLoading || !matches) return
    if (isMatchError) {
      captureException(getMatchError, SENTRY_LOG.GET_MATCH_API_ERROR, '')
    }
  }, [isMatchDataLoading, isMatchError])

  const isDeleted =
    !conversationUserChat || (conversationUser && conversationUser.deleted)

  const [messages, setMessages] = useState<IMessage[]>(previousMessages)
  const {
    messages: messagesList,
    setUser,
    setConversations,
    sendMessageByChannel,
  } = useSendbirdContext()

  const { data: conversationsData } = useQuery<TConversationResponse, Error>(
    ['Conversations'],
    () => getConversations()
  )

  useEffect(() => {
    if (messagesList[conversation.channel_url]) {
      const formatMsgs: IMessage[] = formatMessages(
        messagesList[conversation.channel_url]
      )
      const conversationUserGrades =
        matches &&
        matches.grades?.filter((item) => item.user_id != authUser.id)[0]
      if (conversationUserGrades) {
        const payload: IMessage = {
          _id: GRADE_MESSAGE_ID,
          user: {
            _id: conversationUser?.id,
            name: conversationUser?.first_name,
          },
          createdAt: messages && messages[messages.length - 1]?.createdAt,
        }
        if (conversationUserGrades?.image_id) {
          payload.text = `Liked your photo.`
          payload.image = authUser?.images?.filter(
            (item) => item.id == conversationUserGrades.image_id
          )[0].url
          formatMsgs.splice(messages.length - 1, 0, payload)
        } else if (conversationUserGrades?.quote_id) {
          payload.text = `Liked your answer.`
          const quote =
            userQuotesData &&
            userQuotesData.filter(
              (item) => item.id == conversationUserGrades.quote_id
            )
          payload.question = quote && quote[0].prompt.text
          payload.answer = quote && quote[0].quote
          formatMsgs.splice(messages.length, 0, payload)
        }
      }

      if (!_.differenceWith(messages, formatMsgs, _.isEqual).length) {
        setMessages(formatMsgs)
      }
    }
  }, [messagesList[conversation.channel_url], matches?.id])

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
    setMessages((previousMessages) =>
      GiftedChat.append(previousMessages, [newMsg])
    )
    sendMessageByChannel(conversation.channel_url, conversationUser, message)
  }

  useEffect(() => {
    if (authUser) {
      setShowNotification(!authUser.push_enabled_new_messages)
      setUser(authUser)
    }
    if (conversationsData) {
      setConversations(conversationsData)
    }
  }, [authUser, conversationsData?.sb_app_id, conversationsData?.data])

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
          renderCustomView={(props) => {
            if (props?.currentMessage?.answer) {
              return (
                <LikedComponent
                  answer={props?.currentMessage?.answer}
                  question={props?.currentMessage?.question}
                />
              )
            }
            return null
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
