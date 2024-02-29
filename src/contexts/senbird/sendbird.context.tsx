import React, { useState, useEffect } from 'react'
import SendBird, { PreviousMessageListQuery, UserMessage } from 'sendbird'

import { useQueryClient } from 'react-query'

import { AppEventsLogger } from 'react-native-fbsdk-next'

import { TUser } from '../../fetchers/users.types'
import { createGenericContext } from '../../utils/create-generic-context'
import {
  SendBirdContextType,
  SendbirdIncomingMessage,
  SendBirdProviderProps,
} from './sendbird.types'
import { TConversationResponse } from '../../fetchers/conversations.types'
import { AMPLITUDE_SEND_MESSAGE } from '../../constants/amplitude'

import { sendbird } from '../../../AppWrapper'
import {
  setMessages,
  setSendBirdConnection,
  updateConversation,
  setConversations as setConversationAtRedux,
} from '../../store/matches'
import { captureException } from '../../utils/sentry'
import { SENTRY_LOG, SENTRY_LOG_SENDBIRD } from '../../constants/sentryLog'
import store from '../../store'
import { registerFCMToken } from '../../utils/register-fcm-token'
import { MESSAGE_QUERY_LIMIT } from '../../constants'
import useNotificationBadge from '../../hooks/use-notification-badge'
import { ampli } from '../../ampli'
import { normalizePhone } from '../../utils/normalize-phone'
import phone from 'phone'
import { pushNotificationNewMessage } from '../../fetchers/users'

const [useSendbirdContext, SendBirdContextProvider] =
  createGenericContext<SendBirdContextType>()

const SendbirdProvider = ({ children }: SendBirdProviderProps) => {
  const queryClient = useQueryClient()
  const { updateBadge } = useNotificationBadge()
  const [listQuery, setListQuery] = useState<PreviousMessageListQuery>()

  const [user, setUser] = useState<TUser | null>(
    store?.getState().auth.user || null
  )

  // TODO: Rakin, set conversations are not using now. On next refactor or related task will cleanup this setter.
  const [conversations, setConversations] =
    useState<TConversationResponse | null>()

  useEffect(() => {
    if (!sendbird) {
      return
    }
  }, [sendbird?.currentUser])

  const fetchMessagesByChannelUrl = async (channelUrl: string) => {
    return new Promise((resolve, reject) => {
      try {
        if (!check(channelUrl)) {
          return false
        }
        // messages
        sendbird.GroupChannel.getChannel(
          channelUrl,
          async (groupChannel, error) => {
            if (error) {
              captureException(
                error,
                SENTRY_LOG_SENDBIRD.SENDBIRD_OPEN_CHANNEL_ERROR,
                ''
              )
              return reject(error)
            }
            const listQuery = groupChannel.createPreviousMessageListQuery()
            setListQuery(listQuery)
            const messages = store?.getState().matches.messages
            listQuery.limit =
              (messages[channelUrl] && messages[channelUrl].length + 1) ||
              MESSAGE_QUERY_LIMIT
            listQuery.reverse = true
            await listQuery.load((listMessages, error) => {
              if (error) {
                captureException(
                  error,
                  SENTRY_LOG.SENDBIRD,
                  'Error during fetch messages'
                )
                return reject(error)
              } else {
                saveMessages(channelUrl, listMessages)
                return resolve(listMessages)
              }
            })
          }
        )
      } catch (error) {
        captureException(
          error as Error,
          SENTRY_LOG.SENDBIRD,
          'error fetch message'
        )
        return reject(error)
      }
    })
  }

  const saveMessages = (
    channelUrl: string,
    newMsgs: SendbirdIncomingMessage[]
  ) => {
    const messages = store?.getState().matches.messages
    store?.dispatch(
      setMessages({
        ...messages,
        [channelUrl]: newMsgs,
      })
    )
  }
  const sendMessageAnalytics = async (user: TUser) => {
    if (user.location) {
      const eventParams = {
        mode: user.match_mode || 'DATE',
        location: user.location,
      }
      const sourceUser = store.getState()?.auth?.user
      const ampliParams = {
        ...eventParams,
        sourceUserId:
          sourceUser?.mobile_number &&
          normalizePhone(
            sourceUser.mobile_number.split(
              phone(sourceUser?.mobile_number)?.countryCode as string
            )[1]
          ),
        targetUserId:
          user?.mobile_number &&
          normalizePhone(
            user.mobile_number?.split(
              phone(user.mobile_number)?.countryCode as string
            )[1]
          ),
      }
      ampli.sendMessage(ampliParams)
      AppEventsLogger.logEvent(AMPLITUDE_SEND_MESSAGE, eventParams)
    }
  }
  const initSendBird = async () => {
    return new Promise((resolve, reject) => {
      const conversations = store?.getState().matches.conversations
      const token =
        conversations?.sb_user_access_token ||
        store?.getState().matches.conversations?.sb_user_access_token

      if (!user?.id || !token) {
        return
      }

      try {
        SendBird.setLogLevel(SendBird.LogLevel.NONE)
        const handler = new sendbird.ConnectionHandler()

        handler.onReconnectSucceeded = () => {
          store?.dispatch(setSendBirdConnection(true))
        }
        handler.onReconnectFailed = () => {
          store?.dispatch(setSendBirdConnection(false))
        }
        sendbird.addConnectionHandler(`${user.id}_handlerId`, handler)
        sendbird.connect(user.id, token.toString(), async (user, error) => {
          if (error) {
            captureException(
              error,
              SENTRY_LOG.SENDBIRD,
              'Sendbird connection error'
            )
            return reject(error)
          }
          if (user) {
            await registerFCMToken()
            store?.dispatch(setSendBirdConnection(true))
            return resolve(true)
          }
        })
      } catch (error) {
        captureException(
          error as Error,
          SENTRY_LOG.SENDBIRD,
          'Error during setup SendBirdSyncManager'
        )
        return reject(error)
      }
    })
  }

  /**
   * Marks a channel as read with Sendbird. Should only be called when
   * user views a chat.
   * @param {string} channelUrl
   * @returns
   */
  const markAsRead = async (channelUrl: string) => {
    if (!check(channelUrl)) {
      return false
    }
    sendbird.GroupChannel.getChannel(channelUrl, async (channel, error) => {
      if (error) {
        captureException(error, SENTRY_LOG_SENDBIRD.MARK_AS_READ_ERROR, '')
        return false
      }
      channel.markAsRead().then(async () => {
        const conversation = store
          .getState()
          .matches.conversations?.data.filter(
            (conversation) => conversation?.channel_url == channelUrl
          )[0]
        const sourceUser = store?.getState()?.auth?.user
        store.dispatch(
          updateConversation({
            ...conversation,
            unread_message_count: 0,
            sourceUser,
          })
        )
        await updateBadge(queryClient)
      })
    })
  }

  const sendMessageByChannel = async (
    channelUrl: string,
    user: TUser,
    message: string
  ) => {
    return new Promise((resolve, reject) => {
      if (!check(channelUrl)) {
        return reject(false)
      }
      sendbird.GroupChannel.getChannel(
        channelUrl,
        async (openChannel, error) => {
          if (error) {
            captureException(
              new Error(`getChannel error ${error}`),
              SENTRY_LOG_SENDBIRD.OPEN_CHANNEL_ISSUE,
              'Open channel issue'
            )
            return false
          }
          const params = new sendbird.UserMessageParams()
          params.message = message
          openChannel.sendUserMessage(
            params,
            async (message: UserMessage, error) => {
              if (error) {
                captureException(
                  new Error(`Sending message error ${error}`),
                  SENTRY_LOG.SENDBIRD,
                  'Sending message error'
                )
                return false
              }

              if (user) await sendMessageAnalytics(user)
              // TODO: once PUSH notification resolve on android, remove this
              pushNotificationNewMessage({ user_id: user?.id })
              fetchMessagesByChannelUrl(channelUrl).then(
                // TODO: should be removed
                async (messagesForChannel: []) => {
                  const sourceUser = store?.getState()?.auth?.user
                  const sourceId =
                    sourceUser?.mobile_number &&
                    normalizePhone(
                      sourceUser.mobile_number.split(
                        phone(sourceUser.mobile_number)?.countryCode as string
                      )[1]
                    )
                  const targetId =
                    user?.mobile_number &&
                    normalizePhone(
                      user.mobile_number.split(
                        phone(user.mobile_number)?.countryCode as string
                      )[1]
                    )
                  const messsagesWithUserIds = messagesForChannel?.map(
                    (message) => {
                      return {
                        // eslint-disable-next-line
                        senderId: (message as any)['_sender']?.userId,
                        // eslint-disable-next-line
                        message: (message as any)['message'],
                      }
                    }
                  )
                  const uniqueSenderIds = messsagesWithUserIds
                    ?.map((item) => item.senderId)
                    .filter(
                      (value, index, data) => data.indexOf(value) == index
                    )
                  // 2 since first message is system generated
                  if (
                    messsagesWithUserIds?.length == 2 &&
                    uniqueSenderIds?.length == 2
                  ) {
                    ampli.initiateNewConversation({
                      mode: user?.match_mode || 'unknown',
                      location: user?.location || 'unknown',
                      sourceUserId: sourceId,
                      targetUserId: targetId,
                    })
                  } // Calculate number of exchanges
                  else if (
                    messsagesWithUserIds?.length > 4 &&
                    uniqueSenderIds?.length == 2
                  ) {
                    let numExchangesByOne = 0
                    let numExchangesByTwo = 0
                    const partnerOne = uniqueSenderIds[0]

                    for (const message of messsagesWithUserIds) {
                      if (message.senderId == partnerOne) {
                        numExchangesByOne += 1
                      } else {
                        numExchangesByTwo += 1
                      }
                    }
                    if (numExchangesByOne === 4 && numExchangesByTwo == 4) {
                      ampli.conversation({
                        mode: user?.match_mode,
                        location: user?.location,
                        sourceUserId: sourceId,
                        targetUserId: targetId,
                      })
                    }
                  }
                }
              )
              return resolve(message)
            }
          )
        }
      )
    })
  }
  const clearMessagesFromRedux = () => {
    store.dispatch(setMessages({}))
    store?.dispatch(setSendBirdConnection(false))
    store?.dispatch(setConversationAtRedux([]))
  }
  const check = (channelUrl: string): boolean => {
    if (!channelUrl) {
      captureException(
        new Error('Channel url invalid'),
        SENTRY_LOG.SENDBIRD_FETCH_MESSAGES_ERROR,
        'Channel URL invalid'
      )
      return false
    }
    return true
  }

  return (
    <SendBirdContextProvider
      value={{
        markAsRead,
        clearMessagesFromRedux,
        setUser,
        setConversations,
        conversations,
        fetchMessagesByChannelUrl,
        sendMessageByChannel,
        saveMessages,
        initSendBird,
        listQuery,
      }}>
      {children}
    </SendBirdContextProvider>
  )
}

export { useSendbirdContext, SendbirdProvider }
