import React, { useState, useEffect } from 'react'
// import SendBird, { PreviousMessageListQuery, UserMessage } from 'sendbird'

import { useQueryClient } from 'react-query'

import * as Amplitude from 'expo-analytics-amplitude'
import { AppEventsLogger } from 'react-native-fbsdk-next'

import { TUser } from '../../fetchers/users.types'
import { createGenericContext } from '../../utils/create-generic-context'
import {
  SendBirdContextType,
  SendbirdIncomingMessage,
  SendBirdProviderProps,
} from './sendbird.types'
import { TConversationResponse } from '../../fetchers/conversations.types'
import {
  AMPLITUDE_CONVERSATION,
  AMPLITUDE_INITIATE_NEW_CONVO,
  AMPLITUDE_SEND_MESSAGE,
} from '../../constants/amplitude'

import { sendbird } from '../../../AppWrapper'
import {
  setMessages,
  setSendBirdConnection,
  updateConversation,
} from '../../store/matches'
import { captureException } from '../../utils/sentry'
import { SENTRY_LOG, SENTRY_LOG_SENDBIRD } from '../../constants/sentryLog'
import store from '../../store'
import { registerFCMToken } from '../../utils/register-fcm-token'
import { MESSAGE_QUERY_LIMIT } from '../../constants'
import useNotificationBadge from '../../hooks/use-notification-badge'
import { ConnectionHandler, LogLevel } from '@sendbird/chat'
import { GroupChannel } from '@sendbird/chat/groupChannel'
import {
  BaseMessage,
  UserMessage,
  UserMessageCreateParams,
} from '@sendbird/chat/message'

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
        sendbird.groupChannel
          .getChannel(channelUrl)
          .then(async (groupChannel) => {
            const messages = store?.getState().matches.messages
            const listQuery = groupChannel.createPreviousMessageListQuery({
              limit:
                (messages[channelUrl] && messages[channelUrl].length + 1) ||
                MESSAGE_QUERY_LIMIT,
              reverse: true,
            })
            setListQuery(listQuery)

            // listQuery.limit =
            //   (messages[channelUrl] && messages[channelUrl].length + 1) ||
            //   MESSAGE_QUERY_LIMIT
            // listQuery.reverse = true
            listQuery
              .load()
              .then((listMessages) => {
                saveMessages(channelUrl, listMessages)
                return resolve(listMessages)
              })
              .catch((error) => {
                if (error) {
                  captureException(
                    error,
                    SENTRY_LOG.SENDBIRD,
                    'Error during fetch messages'
                  )
                  return reject(error)
                }
              })
          })
          .catch((error) => {
            if (error) {
              captureException(
                error,
                SENTRY_LOG_SENDBIRD.SENDBIRD_OPEN_CHANNEL_ERROR,
                ''
              )
              return reject(error)
            }
          })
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
    newMsgs: SendbirdIncomingMessage[] | BaseMessage[]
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
    if (user.match_mode && user.location) {
      const eventParams = {
        mode: user.match_mode,
        location: user.location,
      }
      await Amplitude.logEventWithPropertiesAsync(
        AMPLITUDE_SEND_MESSAGE,
        eventParams
      )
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
        const handler = new ConnectionHandler({
          onReconnectSucceeded: () => {
            store?.dispatch(setSendBirdConnection(true))
          },
          onReconnectFailed: () => {
            store?.dispatch(setSendBirdConnection(false))
          },
        })
        // handler.onReconnectSucceeded = () => {
        //   store?.dispatch(setSendBirdConnection(true))
        // }
        // handler.onReconnectFailed = () => {
        //   store?.dispatch(setSendBirdConnection(false))
        // }
        sendbird.addConnectionHandler(`${user.id}_handlerId`, handler)
        sendbird
          .connect(user.id, token.toString())
          .then(async (user) => {
            if (user) {
              await registerFCMToken()
              store?.dispatch(setSendBirdConnection(true))
              return resolve(true)
            }
          })
          .catch((error) => {
            if (error) {
              captureException(
                error,
                SENTRY_LOG.SENDBIRD,
                'Sendbird connection error'
              )
              return reject(error)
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
    sendbird.groupChannel
      .getChannel(channelUrl)
      .then((channel) => {
        channel.markAsRead().then(async () => {
          const conversation = store
            .getState()
            .matches.conversations?.data.filter(
              (conversation) => conversation.channel_url == channelUrl
            )[0]
          store.dispatch(
            updateConversation({ ...conversation, unread_message_count: 0 })
          )
          await updateBadge(queryClient)
        })
      })
      .catch((error) => {
        if (error) {
          captureException(error, SENTRY_LOG_SENDBIRD.MARK_AS_READ_ERROR, '')
          return false
        }
      })
    // sendbird.GroupChannel.getChannel(channelUrl, async (channel, error) => {
    //   if (error) {
    //     captureException(error, SENTRY_LOG_SENDBIRD.MARK_AS_READ_ERROR, '')
    //     return false
    //   }
    //   channel.markAsRead().then(async () => {
    //     const conversation = store
    //       .getState()
    //       .matches.conversations?.data.filter(
    //         (conversation) => conversation.channel_url == channelUrl
    //       )[0]
    //     store.dispatch(
    //       updateConversation({ ...conversation, unread_message_count: 0 })
    //     )
    //     await updateBadge(queryClient)
    //   })
    // })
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
      sendbird.groupChannel
        .getChannel(channelUrl)
        .then(async (openChannel) => {
          const params = {} as UserMessageCreateParams
          params.message = message

          openChannel
            .sendUserMessage(params)
            .onFailed((error) => {
              if (error) {
                captureException(
                  error as Error,
                  SENTRY_LOG.SENDBIRD,
                  'Sending message error'
                )
                return false
              }
            })
            .onSucceeded(async (message) => {
              if (user) await sendMessageAnalytics(user)

              fetchMessagesByChannelUrl(channelUrl).then(
                async (messagesForChannel) => {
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
                  // 2 since first message is system generated
                  if (messsagesWithUserIds?.length == 2) {
                    await Amplitude.logEventWithPropertiesAsync(
                      AMPLITUDE_INITIATE_NEW_CONVO,
                      {
                        mode: user?.match_mode,
                        location: user?.location,
                      }
                    )
                  } // Calculate number of exchanges
                  else if (messsagesWithUserIds?.length > 4) {
                    let numExchanges = 0
                    let currentUserId = messsagesWithUserIds[0].senderId

                    for (const message of messsagesWithUserIds) {
                      if (message.senderId !== currentUserId) {
                        numExchanges += 1
                        currentUserId = message.senderId

                        if (numExchanges === 4) {
                          await Amplitude.logEventWithPropertiesAsync(
                            AMPLITUDE_CONVERSATION,
                            {
                              mode: user?.match_mode,
                              location: user?.location,
                            }
                          )

                          break
                        }
                      }
                    }
                  }
                }
              )
              return resolve(message)
            })
        })
        .catch((error) => {
          if (error) {
            captureException(
              error as Error,
              SENTRY_LOG_SENDBIRD.OPEN_CHANNEL_ISSUE,
              'Open channel issue'
            )
            return false
          }
        })
      // sendbird.GroupChannel.getChannel(
      //   channelUrl,
      //   async (openChannel, error) => {
      //     if (error) {
      //       captureException(
      //         error as Error,
      //         SENTRY_LOG_SENDBIRD.OPEN_CHANNEL_ISSUE,
      //         'Open channel issue'
      //       )
      //       return false
      //     }
      //     const params = new sendbird.UserMessageParams()
      //     params.message = message
      //     openChannel.sendUserMessage(
      //       params,
      //       async (message: UserMessage, error) => {
      //         if (error) {
      //           captureException(
      //             error as Error,
      //             SENTRY_LOG.SENDBIRD,
      //             'Sending message error'
      //           )
      //           return false
      //         }

      //         if (user) await sendMessageAnalytics(user)

      //         fetchMessagesByChannelUrl(channelUrl).then(
      //           async (messagesForChannel) => {
      //             const messsagesWithUserIds = messagesForChannel?.map(
      //               (message) => {
      //                 return {
      //                   // eslint-disable-next-line
      //                   senderId: (message as any)['_sender']?.userId,
      //                   // eslint-disable-next-line
      //                   message: (message as any)['message'],
      //                 }
      //               }
      //             )
      //             // 2 since first message is system generated
      //             if (messsagesWithUserIds?.length == 2) {
      //               await Amplitude.logEventWithPropertiesAsync(
      //                 AMPLITUDE_INITIATE_NEW_CONVO,
      //                 {
      //                   mode: user?.match_mode,
      //                   location: user?.location,
      //                 }
      //               )
      //             } // Calculate number of exchanges
      //             else if (messsagesWithUserIds?.length > 4) {
      //               let numExchanges = 0
      //               let currentUserId = messsagesWithUserIds[0].senderId

      //               for (const message of messsagesWithUserIds) {
      //                 if (message.senderId !== currentUserId) {
      //                   numExchanges += 1
      //                   currentUserId = message.senderId

      //                   if (numExchanges === 4) {
      //                     await Amplitude.logEventWithPropertiesAsync(
      //                       AMPLITUDE_CONVERSATION,
      //                       {
      //                         mode: user?.match_mode,
      //                         location: user?.location,
      //                       }
      //                     )

      //                     break
      //                   }
      //                 }
      //               }
      //             }
      //           }
      //         )
      //         return resolve(message)
      //       }
      //     )
      //   }
      // )
    })
  }
  const clearMessagesFromRedux = () => {
    store.dispatch(setMessages({}))
    store?.dispatch(setSendBirdConnection(false))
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
