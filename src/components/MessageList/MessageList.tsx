import React, { useState, useEffect, useRef, memo } from 'react'
import { GiftedChat, IMessage, DayProps } from 'react-native-gifted-chat'
import { useQuery } from 'react-query'
import { Alert, Platform, StyleSheet, View } from 'react-native'
import { IconButton } from 'react-native-paper'
import { useDispatch } from 'react-redux'
import { MaterialIndicator as Indicator } from 'react-native-indicators'

import { format, isToday, isYesterday } from 'date-fns'
import { useNetInfo } from '@react-native-community/netinfo'
import { diff } from 'deep-object-diff'
import KeyboardManager from 'react-native-keyboard-manager'

import { registerForPushNotificationsAsync } from '../../utils/push-notifications'
import { getUserProfile } from '../../fetchers/users'
import { TUser } from '../../fetchers/users.types'
import MessageBubble from '../../components/MessageBubble'
import Image from '../../components/Image'
// import { giftedKeyboardOffset } from '../../utils/keyboard-offset'
import {
  SendbirdIncomingMessage,
  useSendbirdContext,
} from '../../contexts/senbird'
import formatMessages, { sortMessageBy } from '../../utils/format-messages'
import { TConversation } from '../../fetchers/conversations.types'

// import NotificationAlert from './components/NotificationAlert'
import { captureException } from '../../utils/sentry'
import { SENTRY_LOG } from '../../constants/sentryLog'

import { useSelector } from 'react-redux'
import { AppDispatch, RootState, setUsers } from '../../store'
import {
  GRADE_MESSAGE_ID,
  MESSAGE_QUERY_LIMIT,
  ONE_HOUR_IN_MS,
  SCREEN_HEIGHT,
  SCREEN_WIDTH,
} from '../../constants'
import { Matches } from '../../fetchers/matches/Maches.props'
import { getMatch } from '../../fetchers/matches'
import { TUserQuote } from '../../fetchers/user_quotes.types'
import { getUserQuotes } from '../../fetchers/user_quotes'
import { LikedComponent } from './components/Liked.component'
import { translate } from '../../i18n'
import { setMessages, updateConversations, updateMessageConfigs } from '../../store/matches'
import {
  domesticPhoneNumberContained,
  foreignPhoneNumberContained,
} from '../../utils/helper'
import { ampli } from '../../ampli'

import { CustomInputToolbar } from './components/CustomInputToolbar'
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { palette, typography } from '../../theme'

import { RestyleText } from '../ReStyleText'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'
import { timeStringWithoutLeadingZero } from '../../utils/formatTime'

import { Box } from '../Box'

import useKeyboardListener from '../../hooks/use-keyboardListener'
import LikedImage from './components/LikedImage'
import { INIT_MESSAGE } from './components/INIT_MESSAGE'
// type Props = {
//   authUser: TUser
//   conversation: TConversation
// }
/* Font Size - iPhone 11
 * Date & Time Font: 12.5
 */
const FONT_SIZE = SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.425 : 0.48)

const MessageList = () => {
  // const { numberOfLine } = useSelector(
  //   (state: RootState) => state.keyboardSlice
  // )


  const { messages: messagesList, isSendBirdConnected, conversation, grades } = useSelector(
    (state: RootState) => state.matches
  )
  
  const [is_initialization_completed, setInitializationStatus] = useState(messagesList[conversation?.channel_url] ? true : false)
  const { keyboardVisible } = useKeyboardListener()
  // const [bottomOffset, setBottomOffset] = useState(undefined)
  const composerInputRef = useRef(null)
  const init_ref = useRef()

  // const [showNotification, setShowNotification] = useState<boolean>(false)
  const [isLoadingEarlierMessage, setLoadingEarlierMessage] =
    useState<boolean>(false)
  const [hasMoreMessages, setNoMoreMessages] = useState<boolean>(true)
  const netInfo = useNetInfo()
  
  const { users, user: authUser, userQuotes: userQuotesData, matchedUserQuotes } = useSelector((state: RootState) => state.auth)

    const friend = conversation?.members?.find(
      (member) => member?.user_id !== authUser?.id
    )
  const [conversationUser, setConversationUser] = useState<TUser | null>(null)
  // const { data: readConversationUserData, isLoading } = useQuery<TUser, Error>({
  //   queryKey: ['UserProfile', friend?.user_id],
  //   queryFn: () => getUserProfile(friend?.user_id || ''),
  //   enabled: !!friend,
  // })

  const compareAndUpdate = (origin: TUser | unknown, updated: TUser) => {
    const exist = conversationUser ? conversationUser : origin
    // if (exist && updated) {
      if (Object.keys(diff(exist, updated))?.length) {
        setConversationUser(updated)
      }
    // }
  }

  useEffect(() => {
    KeyboardManager && KeyboardManager.setEnableAutoToolbar(false)
    return () => {
      KeyboardManager && KeyboardManager.setEnableAutoToolbar(true)
    }
  }, [])
  // TODO: DONE
  // useEffect(() => {
  //   let isMounted = true
  //   if (readConversationUserData) {
  //     if (isMounted)
  //       compareAndUpdate(conversationUser || {}, readConversationUserData)
  //     if (isMounted) dispatch(setUsers(readConversationUserData))
  //   }
  //   if (
  //     friend &&
  //     friend?.user_id &&
  //     users &&
  //     Object.keys(users).includes(friend?.user_id)
  //   ) {
  //     compareAndUpdate(
  //       conversationUser || {},
  //       users[friend?.user_id]
  //     )
  //   }
  //   return () => {
  //     isMounted = false
  //   }
  // }, [readConversationUserData, isLoading])

// store user quotes to redux
  // const { data: userQuotesData } = useQuery<TUserQuote[], Error>({
  //   queryKey: [`UserQuotes${authUser?.id}`],
  //   queryFn: () => getUserQuotes(authUser.id),
  // })

  // we can remove it now
  // store conversationUserQuotesData in redux, so next time should not refetch
  // const { data: conversationUserQuotesData } = useQuery<TUserQuote[], Error>({
  //   queryKey: [`UserQuotes${conversationUser?.id}`],
  //   queryFn: () => getUserQuotes(conversationUser?.id),
  // })
  const conversationUserQuotesData = matchedUserQuotes && matchedUserQuotes[conversationUser?.id || '']
  // NOTE: store matches in redux. So next time should not refetch
  // const {
  //   data: matches,
  //   isLoading: isMatchDataLoading,
  //   isError: isMatchError,
  //   error: getMatchError,
  // } = useQuery<Matches, Error>({
  //   enabled: !!conversation?.channel_url,
  //   queryKey: ['Matches', conversation?.channel_url],
  //   queryFn: () => getMatch(conversation?.channel_url),
  // })


  // useEffect(() => {
  //   if (isMatchDataLoading || !matches) return
  //   if (isMatchError) {
  //     captureException(getMatchError, SENTRY_LOG.GET_MATCH_API_ERROR, '')
  //   }
  // }, [isMatchDataLoading, isMatchError])

  // const {
  //   // setUser,
  //   // sendMessageByChannel,
  //   // fetchMessagesByChannelUrl,
  //   // markAsRead,
  //   // listQuery,
  // } = useSendbirdContext()

  // const { messages: messagesList, isSendBirdConnected } = useSelector(
  //   (state: RootState) => state.matches
  // )
  // const dispatch = useDispatch<AppDispatch>()

  

  // useEffect(() => { TODO: Should test and remove this part
  //   let isMounted = true
  //   if (conversation?.channel_url) {
  //     const channelHandler = new sendbird.ChannelHandler()
  //     /**
  //      * channel {Channel}
  //      * message {SendbirdIncomingMessage}
  //      * @description onMessageReceived event provide those above arguments.
  //      */
  //     channelHandler.onMessageReceived = async () => {
  //       const listMessages = await fetchMessagesByChannelUrl(
  //         conversation?.channel_url
  //       )
  //       if (isMounted) saveMessages(conversation?.channel_url, listMessages)
  //     }
  //     sendbird.addChannelHandler(conversation?.channel_url, channelHandler)
  //   }
  //   return () => {
  //     isMounted = false
  //   }
  // }, [conversation?.channel_url])

  const isDeleted =
    !friend || (conversationUser && conversationUser.deleted)

  const getMessages = () => {
    const formatMsgs = getFormattedMessages()
    let generatedMessageOccupied = false
    const formatMsgsWithStartTheChat = formatMsgs?.map((message) => {
      const otherUser = friend?.nickname
      if (
        (message?.text
          ?.toLowerCase()
          ?.includes('to start the chat'.toLowerCase()) ||
          message?.text
            ?.toLowerCase()
            ?.includes('start the chat with'.toLowerCase())) &&
        generatedMessageOccupied == false
      ) {
        generatedMessageOccupied = true
        return {
          ...message,
          text: `Start the chat with ${otherUser}`,
          genarated: true,
        }
      }
      return message
    })
    return formatMsgsWithStartTheChat
  }
  useEffect(() => {
    let isMounted = true

    const formatMsgsWithStartTheChat = getFormattedMessages()
    
    if (messages?.length != formatMsgsWithStartTheChat?.length) {
      if (formatMsgsWithStartTheChat && isMounted)

        setConversationMessages(formatMsgsWithStartTheChat)
    }
    return () => {
      isMounted = false
    }
  }, [
    messagesList[conversation?.channel_url],
    // messagesList[conversation?.channel_url]?.length,
    grades,
    conversationUserQuotesData,
    // conversation?.channel_url,
    conversationUser
  ])

  const getFormattedMessages = () => {
    if (conversation?.channel_url &&grades && messagesList[conversation?.channel_url] && conversationUser && grades[conversation?.channel_url]?.grades) {
      
      const formatMsgs =
        formatMessages(messagesList[conversation?.channel_url]) || []
 
      const sortedGrades =  [...grades[conversation?.channel_url].grades].sort(
        (a, b) => new Date(a.created_at) - new Date(b.created_at)
      )
      
      if (sortedGrades && sortedGrades?.length > 1) {
        
        const first_like_or_prompt = sortedGrades[0]

        const isInitialMessage = formatMsgs?.filter((item) =>
          item?.text?.toLowerCase().includes('start the chat'.toLowerCase())
        )
        
        if (isInitialMessage?.length > 0) {
          const first_acted_user =
            first_like_or_prompt?.user_id == authUser?.id
              ? authUser
              : conversationUser
          const payload: IMessage = {
            _id: GRADE_MESSAGE_ID,
            user: {
              _id: first_acted_user?.id,
              name: first_acted_user?.first_name,
            },
          }
          const is_first_element_liked_by_me =
            first_like_or_prompt?.user_id == authUser?.id
          if (first_like_or_prompt?.image_id) {
      
            let url = ''
            if (
              authUser?.images?.filter(
                (item) => item.id == first_like_or_prompt?.image_id
              ).length
            ) {
              url = authUser?.images?.filter(
                (item) => item.id == first_like_or_prompt?.image_id
              )[0].url
            } else if (
              conversationUser?.images?.filter(
                (item) => item.id == first_like_or_prompt?.image_id
              ).length
            ) {
              url = conversationUser?.images?.filter(
                (item) => item.id == first_like_or_prompt?.image_id
              )[0].url
            }
            if(!url){
               url = is_first_element_liked_by_me
              ? conversationUser?.images[0].url
              : authUser?.images[0].url
            }
            // if (!url) return
            payload.image = url
            payload.createdAt = new Date(
              first_like_or_prompt?.created_at
            ).getTime()

            payload.text = first_like_or_prompt?.comment || `Liked your photo`

            formatMsgs?.splice(formatMsgs?.length, 0, payload)
          } else if (first_like_or_prompt?.quote_id) {
            if (!userQuotesData || !conversationUserQuotesData) return
            payload.text = first_like_or_prompt?.comment || `Liked your answer`
            let quote
            if (
              userQuotesData &&
              userQuotesData.filter(
                (item) => item.id == first_like_or_prompt.quote_id
              )
            ) {
              quote = userQuotesData.filter(
                (item) => item.id == first_like_or_prompt.quote_id
              )
            } else if (
              conversationUserQuotesData &&
              conversationUserQuotesData.filter(
                (item) => item.id == first_like_or_prompt.quote_id
              )
            ) {
              quote = conversationUserQuotesData.filter(
                (item) => item.id == first_like_or_prompt.quote_id
              )
            }
            if(!quote){
              // NOTE: selected  quote is updated. So selected quote not available in api response
              const url = is_first_element_liked_by_me
              ? conversationUser?.images[0].url
              : authUser?.images[0].url
 
            payload.image = url
            payload.createdAt = new Date(
              first_like_or_prompt?.created_at
            ).getTime()

            payload.text = first_like_or_prompt?.comment || `Liked your photo`
            formatMsgs?.splice(formatMsgs?.length, 0, payload)
            return
            }
            payload.question = quote && quote.length && quote[0].prompt.text
            payload.answer = quote && quote.length && quote[0].quote
            payload.createdAt = new Date(
              first_like_or_prompt?.created_at
            ).getTime()
            formatMsgs?.splice(formatMsgs?.length, 0, payload)
          } else {
 
            // No liked element available.
            const url = is_first_element_liked_by_me
              ? conversationUser?.images[0].url
              : authUser?.images[0].url
            if (!url) return
            payload.image = url
            payload.createdAt = new Date(
              first_like_or_prompt?.created_at
            ).getTime()

            payload.text = first_like_or_prompt?.comment || `Liked your photo`
            formatMsgs?.splice(formatMsgs?.length, 0, payload)
          }
        }
      }
  

      return formatMsgs
    } 
  }
  const [messages, setConversationMessages] = useState<
    IMessage[] | SendbirdIncomingMessage[]
  >(getMessages() || [])
  // whole screen up when text box increase
  // useEffect(() => {
  //   let isMounted = true
  //   let offset
  //   if (Platform.OS === 'ios') {
  //     switch (numberOfLine) {
  //       case 1:
  //         offset = 0
  //         break
  //       case 2:
  //         offset = 3
  //         break
  //       case 3:
  //         offset = 6
  //         break
  //       default:
  //         offset = numberOfLine >= 4 ? 7 : undefined
  //     }
  //   }
  //   if (isMounted) setBottomOffset(offset)
  //   return () => {
  //     isMounted = false
  //   }
  // }, [numberOfLine, bottomOffset])

  // dynamic padding style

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
    init_ref?.current?.sendMessage(conversationUser, message)
    if (domesticPhoneNumber) {
      ampli.sendDomesticPhoneNumber({
        phone: domesticPhoneNumber,
      })
    } else if (foreignPhoneNumber) {
      ampli.sendForeignPhoneNumber({
        phone: foreignPhoneNumber,
      })
    }

    // try {
    //   const messageResponse = await sendMessageByChannel(
    //     conversation?.channel_url,
    //     conversationUser,
    //     message
    //   )
    //   dispatch(
    //     updateConversations({
    //       url: messageResponse?.channelUrl,
    //       lastMessage: { ...messageResponse, user: user },
    //       unreadMessageCount: 0,
    //       sort: true,
    //       user: user,
    //     })
    //   )
    //   const previousMessages = messagesList[conversation?.channel_url]
    //   if (
    //     previousMessages &&
    //     !previousMessages.some(
    //       (message) => message?.messageId == messageResponse?.messageId
    //     )
    //   ) {
    //     const withLatestMessage = [messageResponse, ...previousMessages]
    //     dispatch(
    //       setMessages({
    //         ...messagesList,
    //         [conversation?.channel_url]: withLatestMessage,
    //       })
    //     )
    //   }
    // } catch (error) {
    //   captureException(new Error(`Send message error in 325 ${error}`), '', '')
    // }
  }

  // useEffect(() => {
  //   let isMounted = true
  //   if (authUser) {
  //     if (isMounted) setShowNotification(!authUser.push_enabled_new_messages)
  //     if (isMounted) setUser(authUser)
  //   }
  //   return () => {
  //     isMounted = false
  //   }
  // }, [authUser])

  useEffect(() => {
      const toValue = is_initialization_completed ? 0 : 1
    
      isMessageLoading.value = withTiming(toValue, { duration: 100 })
      
    
   
  }, [
    is_initialization_completed
  ])

  useEffect(() => {
    if (keyboardVisible) {
      isKeyboardVisible.value = withTiming(1, { duration: 100 })
    } else {
      isKeyboardVisible.value = withTiming(0, { duration: 100 })
    }
  }, [keyboardVisible])

  // const refetchEarlierMessage = async () => {
  //   const channelUrl = conversation?.channel_url
  //   if (!channelUrl) {
  //     captureException(new Error('Channel not found'), '', '')
  //   }

  //   if (listQuery?.hasMore) {
  //     setLoadingEarlierMessage(true)
  //     listQuery.limit = MESSAGE_QUERY_LIMIT
  //     listQuery.reverse = true

  //     listQuery.load((listMessages, error) => {
  //       setLoadingEarlierMessage(false)
  //       if (error) {
  //         captureException(
  //           error,
  //           SENTRY_LOG.SENDBIRD,
  //           'Error during fetch messages'
  //         )
  //         return
  //       }
  //       const channelMessages = messagesList[channelUrl]
  //       // Merge and Remove duplicate messages
  //       const allMessages = [
  //         ...new Map(
  //           [...channelMessages, ...listMessages].map((message) => [
  //             message['messageId'],
  //             message,
  //           ])
  //         ).values(),
  //       ]
  //       dispatch(
  //         setMessages({
  //           ...messagesList,
  //           [channelUrl]: sortMessageBy(allMessages, 'createdAt'), // Sorted based on created date
  //         })
  //       )
  //     })
  //   } else {
  //     setNoMoreMessages(false)
  //     dispatch(updateMessageConfigs({
  //       key: channelUrl, hasMore: false
  //     }))
  //   }
  // }

  // const getMessageContainerStyle = () => {
  //   // if (numberOfLine == 1) {
  //   //   return styles.messageContainerPaddingLineOne 
  // // }
  //   if (numberOfLine == 2) {
  //     return styles.messageContainerPaddingLineTwo
  //   } else if (numberOfLine == 3) {
  //     return styles.messageContainerPaddingLineThree
  //   } else if (numberOfLine >= 4) {
  //     return styles.messageContainerPaddingLineFour
  //   } else {
  //     return {paddingBottom: 12}
  //   }
  //   // else {
  //   //   return styles.messageContainerPaddingZero
  //   // }
  // }
  const paddingBottomValueOfMessageContainer = useSharedValue((1 * FONT_SIZE * 1.6))
  const messageContainerStyle = useAnimatedStyle(() => ({
    paddingBottom: paddingBottomValueOfMessageContainer.value
  }))


  const isMessageLoading = useSharedValue(0)
  const loaderStyle = useAnimatedStyle(() => ({
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    transform: [
      {
        scale: interpolate(isMessageLoading.value, [0, 1], [0, 1]),
      },
    ],
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    backgroundColor: palette.transparent,
    opacity: interpolate(isMessageLoading.value, [0, 1], [0, 1]),
  }))

  const isKeyboardVisible = useSharedValue(0)
  const containerStyle = useAnimatedStyle(() => ({
    marginBottom: interpolate(isKeyboardVisible.value, [0, 1], [24, 16]),
    flex: 1,
    backgroundColor: palette.white,
  }))

  
  return (
    <>
    <Animated.View
      style={containerStyle}>
      <Animated.View style={loaderStyle}>
        <Indicator color={palette.grey5} size={40} />
      </Animated.View>

      <GiftedChat
        messagesContainerStyle={messageContainerStyle}
        dateFormat="llll"
        scrollToBottom
        isTyping
        infiniteScroll
        isCustomViewBottom={true}
        placeholder={translate('common.sendAMessage')}
        bottomOffset={-10}
        onSend={(ms: IMessage[]) => {
          ms.forEach(async (message: IMessage) => {
            await handleSend(message.text)
            // setShowNotification(false)
          })
          setConversationMessages(GiftedChat.append(messages, ms))
          composerInputRef?.current?.clear()
        }}
        messages={messages}
        user={{
          _id: authUser.id,
        }}
        renderDay={(
          props: Readonly<DayProps<IMessage>> &
            Readonly<{
              children?: React.ReactNode
            }>
        ) => {
          const previousMessageDate = props.previousMessage?.createdAt as number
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
              <Box style={styles.dateView}>
                <RestyleText style={styles.dayText}>
                  {dayString || ''}
                </RestyleText>
                <RestyleText style={styles.timeText}>
                  {timeStringWithoutLeadingZero(timeString) || ''}
                </RestyleText>
              </Box>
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
                text={props?.currentMessage?.text}
                position={props?.position}
              />
            )
          }
          return null
        }}
        renderMessageImage={(props) => {
          if (props?.currentMessage?.image) {
            return (
              <LikedImage
                source={props?.currentMessage?.image}
                imageStyle={styles.customImageStyle}
                text={props?.currentMessage?.text}
                position={props?.position}
              />
            )
          }
          return null
        }}
        onLoadEarlier={() => init_ref?.current?.refetchEarlierMessage()}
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
            <CustomInputToolbar
              composerInputRef={composerInputRef}
              onSend={(message: string) => {
                if (!onSend) {
                  captureException(new Error('Message not sent'), '', '')
                  return
                }
                onSend([{ text: message }])
              }}
              onTextChanged={props?.onTextChanged}
              onLineNumberChange={(e) => {
                // if(e != numberOfLine){
                //   setNumberOfLine(e)
                // }
                // if (numberOfLine == 2) {
                //   return styles.messageContainerPaddingLineTwo
                // } else if (numberOfLine == 3) {
                //   return styles.messageContainerPaddingLineThree
                // } else if (numberOfLine >= 4) {
                //   return styles.messageContainerPaddingLineFour
                const duration = 300
                if(e <=5){
                  paddingBottomValueOfMessageContainer.value = withTiming(e * (FONT_SIZE * 1.6), {duration})
                  
                }
                // return
                // if(e == 2){
                //   paddingBottomValueOfMessageContainer.value = withTiming(25, {duration})
                // } else if(e == 3){
                //   paddingBottomValueOfMessageContainer.value = withTiming(45, {duration})
                // } else if(e == 4){
                //   paddingBottomValueOfMessageContainer.value = withTiming(55, {duration})
                // } else if(e >= 4){
                //   paddingBottomValueOfMessageContainer.value = withTiming(65, {duration})
                // }else {
                //   paddingBottomValueOfMessageContainer.value = withTiming(12, {duration})
                // }
              }}
              props={props}
              text={props?.text}
            />
          )
        }}
        maxComposerHeight={isDeleted ? 0 : undefined}
        minInputToolbarHeight={isDeleted ? 0 : undefined}
      />
    </Animated.View>
    <INIT_MESSAGE is_initialization_completed={is_initialization_completed}  setInitializationStatus={setInitializationStatus} compareAndUpdate={compareAndUpdate} ref={init_ref} 
     setLoadingEarlierMessage={setLoadingEarlierMessage} setNoMoreMessages={setNoMoreMessages} />
    </>
  )
}

export default  memo(MessageList, () => (true))

export const styles = StyleSheet.create({
  imageStyle: {
    width: 35,
    height: 35,
    borderRadius: 20,
  },
  loaderStyle: {
    marginLeft: 15,
    marginTop: 15,
  },
  renderEarlierMessageLoader: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  customImageStyle: {
    width: SCREEN_WIDTH * 0.65,
    height: SCREEN_HEIGHT * 0.295,
    margin: 0,
    borderRadius: 10,
  },

  /* style for timestamp */
  dateView: {
    alignSelf: 'center',
    flexDirection: 'row',
    marginTop: 25,
    marginBottom: 10,
  },
  dayText: {
    fontFamily: typography.GoulongBold,
    color: palette.grey15,
    fontSize: FONT_SIZE * 1.05, //12
  },
  timeText: {
    fontFamily: typography.Goulong,
    color: palette.grey8,
    fontSize: FONT_SIZE, //12
  },
  /* :::Here is Bottom padding:::
   * Line 1: 15
   * Line 2: 25
   * Line 3: 45
   * Line 4: 50
   */
  // messageContainerPaddingZero: {
  //   paddingBottom: 0,
  // },
  // messageContainerPaddingLineOne: {
  //   paddingBottom: 12,
  // },
  // messageContainerPaddingLineTwo: {
  //   paddingBottom: 25,
  // },
  // messageContainerPaddingLineThree: {
  //   paddingBottom: 45,
  // },
  // messageContainerPaddingLineFour: {
  //   paddingBottom: 50,
  // },
})
