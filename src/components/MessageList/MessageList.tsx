import React, { useState, useEffect } from 'react'
import {
  GiftedChat,
  IMessage,
  InputToolbar,
  DayProps,
  MessageImage,
  Composer,
} from 'react-native-gifted-chat'
import { useQuery } from 'react-query'
import { Alert, Platform, View, Image as RNImage } from 'react-native'
import { IconButton } from 'react-native-paper'
import { useDispatch } from 'react-redux'

import { MessageListShimmer } from './Shimmer'
import { format, isToday, isYesterday } from 'date-fns'
import { useNetInfo } from '@react-native-community/netinfo'
import { diff } from 'deep-object-diff'
import KeyboardManager from 'react-native-keyboard-manager'

import { registerForPushNotificationsAsync } from '../../utils/push-notifications'
import { getUserProfile } from '../../fetchers/users'
import { TUser } from '../../fetchers/users.types'
import MessageBubble from '../../components/MessageBubble'
import { giftedKeyboardOffset } from '../../utils/keyboard-offset'
import {
  SendbirdIncomingMessage,
  useSendbirdContext,
} from '../../contexts/senbird'
import formatMessages, { sortMessageBy } from '../../utils/format-messages'
import Image from '../../components/Image'
import { DateView, DayText, TimeText, styles } from './MessageList.styled'
import { TConversation } from '../../fetchers/conversations.types'

import NotificationAlert from './components/NotificationAlert'
import { captureException } from '../../utils/sentry'
import { SENTRY_LOG } from '../../constants/sentryLog'
import { sendbird } from '../../../AppWrapper'
import { useSelector } from 'react-redux'
import { AppDispatch, RootState, setUsers } from '../../store'
import {
  GRADE_MESSAGE_ID,
  MESSAGE_QUERY_LIMIT,
  ONE_HOUR_IN_MS,
} from '../../constants'
import { Matches } from '../../fetchers/matches/Maches.props'
import { getMatch } from '../../fetchers/matches'
import { TUserQuote } from '../../fetchers/user_quotes.types'
import { getUserQuotes } from '../../fetchers/user_quotes'
import { LikedComponent } from './components/Liked.component'
import { translate } from '../../i18n'
import { setMessages, updateConversations } from '../../store/matches'
import {
  domesticPhoneNumberContained,
  foreignPhoneNumberContained,
} from '../../utils/helper'
import { ampli } from '../../ampli'
import { Box } from '../Box'
import { dynamicSpace } from '../../utils/styleUtils'
import { TouchableOpacity } from 'react-native-gesture-handler'
import ArrowTopIcon from '../../assets/icons/arrow_top.png'
type Props = {
  authUser: TUser
  conversation: TConversation
}

const MessageList = ({ authUser, conversation }: Props) => {
  const pushToken = registerForPushNotificationsAsync()
  const [showNotifation, setShowNotification] = useState<boolean>(false)
  const [isLoadingEarlierMessage, setLoadingEarlierMessage] =
    useState<boolean>(false)
  const [hasMoreMessages, setNoMoreMessages] = useState<boolean>(true)
  const netInfo = useNetInfo()
  const [composerMinHeight, setComposerMinHeight] = useState(undefined)
  const conversationUserChat = conversation?.members?.find(
    (member) => member?.user_id !== authUser?.id
  )
  const { users } = useSelector((state: RootState) => state.auth)

  const [conversationUser, setConversationUser] = useState<TUser | null>(null)
  const { data: readConversationUserData, isLoading } = useQuery<TUser, Error>({
    queryKey: ['UserProfile', conversationUserChat?.user_id],
    queryFn: () => getUserProfile(conversationUserChat?.user_id || ''),
    enabled: !!conversationUserChat,
  })

  const compareAndUpdate = (origin: TUser | unknown, updated: TUser) => {
    if (origin && updated) {
      if (Object.keys(diff(origin, updated))?.length) {
        setConversationUser(updated)
      }
    }
  }

  useEffect(() => {
    KeyboardManager && KeyboardManager.setEnableAutoToolbar(false)
    return () => {
      KeyboardManager && KeyboardManager.setEnableAutoToolbar(true)
    }
  }, [])
  useEffect(() => {
    if (readConversationUserData) {
      compareAndUpdate(conversationUser || {}, readConversationUserData)
      dispatch(setUsers(readConversationUserData))
    }
    if (
      conversationUserChat &&
      conversationUserChat?.user_id &&
      users &&
      Object.keys(users).includes(conversationUserChat?.user_id)
    ) {
      compareAndUpdate(
        conversationUser || {},
        users[conversationUserChat?.user_id]
      )
    }
  }, [readConversationUserData, isLoading])

  const { data: userQuotesData } = useQuery<TUserQuote[], Error>({
    queryKey: ['UserQuotes', authUser.id],
    queryFn: () => getUserQuotes(authUser.id),
  })
  const {
    data: matches,
    isLoading: isMatchDataLoading,
    isError: isMatchError,
    error: getMatchError,
  } = useQuery<Matches, Error>({
    enabled: !!conversation?.channel_url,
    queryKey: ['Matches', conversation?.channel_url],
    queryFn: () => getMatch(conversation?.channel_url),
  })

  useEffect(() => {
    if (isMatchDataLoading || !matches) return
    if (isMatchError) {
      captureException(getMatchError, SENTRY_LOG.GET_MATCH_API_ERROR, '')
    }
  }, [isMatchDataLoading, isMatchError])

  const {
    setUser,
    sendMessageByChannel,
    saveMessages,
    fetchMessagesByChannelUrl,
    markAsRead,
    listQuery,
  } = useSendbirdContext()

  const { messages: messagesList, isSendBirdConnected } = useSelector(
    (state: RootState) => state.matches
  )
  const [initialLoader, setInitialLoader] = useState<boolean>(true)
  const dispatch = useDispatch<AppDispatch>()

  const [messages, setConversationMessages] = useState<
    IMessage[] | SendbirdIncomingMessage[]
  >(formatMessages(messagesList[conversation?.channel_url]) || [])
  useEffect(() => {
    if (conversation?.channel_url) {
      const channelHandler = new sendbird.ChannelHandler()
      /**
       * channel {Channel}
       * message {SendbirdIncomingMessage}
       * @description onMessageReceived event provide those above arguments.
       */
      channelHandler.onMessageReceived = async () => {
        const listMessages = await fetchMessagesByChannelUrl(
          conversation?.channel_url
        )
        saveMessages(conversation?.channel_url, listMessages)
      }
      sendbird.addChannelHandler(conversation?.channel_url, channelHandler)
    }
  }, [conversation?.channel_url])

  useEffect(() => {
    if (!isLoading) {
      setTimeout(() => {
        setInitialLoader(false)
      }, 500)
    }
  }, [isLoading])
  const isDeleted =
    !conversationUserChat || (conversationUser && conversationUser.deleted)

  useEffect(() => {
    const formatMsgs = getFormattedMessages()
    if (messages?.length != formatMsgs?.length) {
      formatMsgs && setConversationMessages(formatMsgs)
    }
  }, [
    messagesList[conversation?.channel_url],
    messagesList[conversation?.channel_url]?.length,
    matches?.id,
  ])
  const getFormattedMessages = () => {
    if (messagesList[conversation?.channel_url]) {
      const formatMsgs =
        formatMessages(messagesList[conversation?.channel_url]) || []

      const conversationUserGrades =
        matches &&
        matches.grades?.filter((item) => item?.user_id != authUser.id)[0]
      const isInitialMessage = messages?.filter((item) =>
        item?.text.includes('to start the chat')
      )
      if (conversationUserGrades && isInitialMessage?.length > 0) {
        const payload: IMessage = {
          _id: GRADE_MESSAGE_ID,
          user: {
            _id: conversationUser?.id,
            name: conversationUser?.first_name,
          },
        }
        if (
          conversationUserGrades?.image_id &&
          authUser?.images &&
          Array.isArray(authUser?.images)
        ) {
          payload.text = conversationUserGrades?.comment || `Liked your photo.`
          const images = authUser?.images?.filter(
            (item) => item.id == conversationUserGrades.image_id
          )
          if (images && images.length && images[0].url) {
            payload.image = images[0].url
            formatMsgs?.splice(formatMsgs?.length - 1, 0, payload)
          }
        } else if (
          conversationUserGrades?.quote_id &&
          userQuotesData &&
          Array.isArray(userQuotesData)
        ) {
          payload.text = `Liked your answer.`
          const quote =
            userQuotesData &&
            userQuotesData.filter(
              (item) => item.id == conversationUserGrades.quote_id
            )
          payload.question = quote && quote.length && quote[0].prompt.text
          payload.answer = quote && quote.length && quote[0].quote
          formatMsgs?.splice(formatMsgs?.length - 1, 0, payload)
        }
      }
      return formatMsgs
    }
  }

  const handleSend = async (message: string) => {
    if (!conversation) {
      captureException(
        new Error('conversation not found'),
        SENTRY_LOG.CONVERSATION_NOT_FOUND,
        ''
      )
      Alert.alert('Please try again')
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
      captureException(
        new Error('No message to send'),
        SENTRY_LOG.CONVERSATION_USER_NOT_FOUND,
        ''
      )

      return
    }

    if (!netInfo.isConnected) {
      Alert.alert(
        "Not currently connected to internet. We'll try our best to deliver your message."
      )
    }

    const domesticPhoneNumber = domesticPhoneNumberContained(message)
    const foreignPhoneNumber = foreignPhoneNumberContained(message)
    if (domesticPhoneNumber) {
      ampli.sendDomesticPhoneNumber({
        phone: domesticPhoneNumber,
      })
    } else if (foreignPhoneNumber) {
      ampli.sendForeignPhoneNumber({
        phone: foreignPhoneNumber,
      })
    }

    const messageResponse = await sendMessageByChannel(
      conversation?.channel_url,
      conversationUser,
      message
    )
    dispatch(
      updateConversations({
        url: messageResponse?.channelUrl,
        lastMessage: messageResponse,
        unreadMessageCount: 0,
        sort: true,
      })
    )
    const previousMessages = messagesList[conversation?.channel_url]
    if (
      previousMessages &&
      !previousMessages.some(
        (message) => message?.messageId == messageResponse?.messageId
      )
    ) {
      const withLatestMessage = [messageResponse, ...previousMessages]
      dispatch(
        setMessages({
          ...messagesList,
          [conversation?.channel_url]: withLatestMessage,
        })
      )
    }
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
    }
  }, [
    conversation?.channel_url,
    conversation?.last_message,
    isSendBirdConnected,
  ])

  const refetchEarlierMessage = async () => {
    const channelUrl = conversation?.channel_url
    if (!channelUrl) {
      captureException(new Error('Channel not found'), '', '')
    }
    if (listQuery?.hasMore) {
      setLoadingEarlierMessage(true)
      listQuery.limit = MESSAGE_QUERY_LIMIT
      listQuery.reverse = true

      listQuery.load((listMessages, error) => {
        setLoadingEarlierMessage(false)
        if (error) {
          captureException(
            error,
            SENTRY_LOG.SENDBIRD,
            'Error during fetch messages'
          )
          return
        }
        const channelMessages = messagesList[channelUrl]
        // Merge and Remove duplicate messages
        const allMessages = [
          ...new Map(
            [...channelMessages, ...listMessages].map((message) => [
              message['messageId'],
              message,
            ])
          ).values(),
        ]
        dispatch(
          setMessages({
            ...messagesList,
            [channelUrl]: sortMessageBy(allMessages, 'createdAt'), // Sorted based on created date
          })
        )
      })
    } else {
      setNoMoreMessages(false)
    }
  }
  return (
    <Box marginBottom={'xxxl'} flex={1}>
      {showNotifation && conversationUser && !pushToken ? (
        <NotificationAlert
          onClose={() => setShowNotification(false)}
          conversationUser={conversationUser}
        />
      ) : null}

      {isLoading && !messagesList[conversation?.channel_url] ? (
        <MessageListShimmer />
      ) : (
        <GiftedChat
          messagesContainerStyle={[styles.messageContainer]}
          dateFormat="llll"
          scrollToBottom
          isTyping
          infiniteScroll
          placeholder={translate('common.sendAMessage')}
          bottomOffset={
            Platform.OS === 'ios' ? giftedKeyboardOffset() - 20 : undefined
          }
          onSend={(messages: IMessage[]) => {
            messages.forEach(async (message: IMessage) => {
              await handleSend(message.text)
              setShowNotification(false)
            })
          }}
          messages={
            initialLoader
              ? []
              : isDeleted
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
                  ...(getFormattedMessages() || []),
                ]
              : getFormattedMessages() || []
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
                  style={styles.imageStyle}
                  loaderStyle={styles.loaderStyle}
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
          renderMessageImage={(props) => {
            return (
              <MessageImage {...props} imageStyle={styles.customImageStyle} />
            )
          }}
          onLoadEarlier={refetchEarlierMessage}
          renderLoadEarlier={({ onLoadEarlier, isLoadingEarlier }) => {
            if (
              messagesList &&
              messagesList[conversation?.channel_url]?.length >
                MESSAGE_QUERY_LIMIT - 1
            ) {
              return (
                <View style={styles.renderEarlierMessageLoader}>
                  <IconButton
                    disabled={isLoadingEarlier}
                    onPress={onLoadEarlier}
                    icon={isLoadingEarlier ? 'loading' : 'reload'}></IconButton>
                </View>
              )
            } else {
              return null
            }
          }}
          loadEarlier={hasMoreMessages}
          isLoadingEarlier={isLoadingEarlierMessage}
          renderBubble={(props: never) => (
            <MessageBubble isSuperLike={conversation?.isSuperLike} {...props} />
          )}
          renderInputToolbar={(props) => {
            const { onSend } = props
            if (isDeleted) {
              return null
            }
            return (
              <InputToolbar
                {...props}
                containerStyle={dynamicSpace(0).borderTopWidth}
                renderSend={() => (
                  <TouchableOpacity
                    onPress={() => {
                      if (!onSend) {
                        return
                      }
                      onSend([{ text: props?.text?.trim() }])
                      props.onTextChanged('')
                    }}
                    disabled={!props?.text}>
                    <Box
                      marginHorizontal={'ten'}
                      marginBottom={'five'}
                      width={40}
                      height={40}
                      justifyContent="center"
                      alignItems="center"
                      backgroundColor={
                        props?.text ? 'primary' : 'disabled_deep'
                      }
                      borderRadius={25}>
                      <RNImage
                        style={{
                          ...dynamicSpace(15).width,
                          ...dynamicSpace(25).height,
                        }}
                        source={ArrowTopIcon}
                      />
                    </Box>
                  </TouchableOpacity>
                )}
                renderComposer={(composerProps) => {
                  return (
                    <Box
                      flexDirection="row"
                      alignItems="center"
                      flex={1}
                      paddingTop={'ten'}>
                      <Box
                        borderWidth={1}
                        borderColor="grey4"
                        marginLeft={'xl'}
                        borderRadius={30}
                        alignSelf="center"
                        flex={1}
                        height={composerMinHeight > 50 ? composerMinHeight : 50}
                        paddingTop={'five'}>
                        <Composer
                          {...composerProps}
                          multiline={true}
                          onTextChanged={(text) => {
                            if (
                              text &&
                              text.length % 35 == 0 &&
                              text.length / 35 <= 10
                            ) {
                              setComposerMinHeight(
                                (30 + 10) * (text.length / 35)
                              )
                            }
                            if (text.length == 0) {
                              setComposerMinHeight(undefined)
                            }
                            props.onTextChanged(text)
                          }}
                          textInputStyle={{
                            ...dynamicSpace(17).fontSize,
                            ...dynamicSpace(10).paddingRight,
                          }}
                          composerHeight={composerMinHeight}
                        />
                      </Box>
                    </Box>
                  )
                }}
              />
            )
          }}
          minComposerHeight={isDeleted ? 0 : composerMinHeight}
          maxComposerHeight={isDeleted ? 0 : undefined}
          minInputToolbarHeight={isDeleted ? 0 : undefined}
        />
      )}
    </Box>
  )
}

export default MessageList
