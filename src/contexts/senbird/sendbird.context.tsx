import React, { useState, useEffect } from 'react'
import SendBird, { UserMessage } from 'sendbird'
import AsyncStorage from '@react-native-async-storage/async-storage'
import SendBirdSyncManager from 'sendbird-syncmanager'
import { useQueryClient } from 'react-query'
import { useMutation } from 'react-query'
import * as Amplitude from 'expo-analytics-amplitude'
import { AppEventsLogger } from 'react-native-fbsdk-next'

import { pushNotificationNewMessage } from '../../fetchers/users'
import { TPushNotificationNewMessageRequest } from '../../fetchers/users.types'
import { TUser } from '../../fetchers/users.types'
import { createGenericContext } from '../../utils/create-generic-context'
import { SendBirdContextType, SendBirdProviderProps } from './sendbird.types'
import { TConversationResponse } from '../../fetchers/conversations.types'
import {
  AMPLITUDE_CONVERSATION,
  AMPLITUDE_INITIATE_NEW_CONVO,
  AMPLITUDE_SEND_MESSAGE,
} from '../../constants/amplitude'
import store from '../../store'
import { sendbird } from '../../../App'
import { getConversationsThunk } from '../../store/matches'
import { captureException } from '../../utils/sentry'
import { SENTRY_LOG, SENTRY_LOG_SENDBIRD } from '../../constants/sentryLog'

const [useSendbirdContext, SendBirdContextProvider] =
  createGenericContext<SendBirdContextType>()

type TChannel = SendBird.GroupChannel
type TMessage =
  | SendBird.UserMessage
  | SendBird.FileMessage
  | SendBird.AdminMessage
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type TMessageCollection = any

let numberOfConnection = 0
const SendbirdProvider = ({ children }: SendBirdProviderProps) => {
  const queryClient = useQueryClient()

  const [isConnected, setIsConnected] = useState<boolean>(false)
  const [channels, setChannels] = useState<Record<string, TChannel>>({})
  const [, setCollections] = useState<Record<string, TMessageCollection>>({})
  const [messages, setMessages] = useState<Record<string, TMessage[]>>({})

  const [user, setUser] = useState<TUser | null>(
    store?.getState().auth.user || null
  )
  const [conversations, setConversations] =
    useState<TConversationResponse | null>()

  const { mutate: mutatePushNotificationNewMessage } = useMutation(
    (body: TPushNotificationNewMessageRequest) =>
      pushNotificationNewMessage(body)
  )

  useEffect(() => {
    if (!sendbird) {
      console.warn('No sendbird')
      return
    }

    SendBirdSyncManager.useReactNative(AsyncStorage)
    SendBirdSyncManager.sendBird = sendbird
  }, [sendbird?.currentUser])

  useEffect(() => {
    if (!user?.id || !sendbird) {
      return
    }

    if (
      !isConnected &&
      conversations?.sb_user_access_token &&
      numberOfConnection == 0 &&
      !sendbird.currentUser
    ) {
      initSendBird(sendbird)
    }
  }, [user?.id, conversations?.sb_user_access_token])

  const fetchMessagesByChannelUrl = async (channelUrl: string) => {
    return new Promise((resolve) => {
      try {
        if (!check(channelUrl)) {
          return false
        }
        // messages
        sendbird.GroupChannel.getChannel(
          channelUrl,
          async (openChannel, error) => {
            if (error) {
              captureException(
                error,
                SENTRY_LOG_SENDBIRD.SENDBIRD_OPEN_CHANNEL_ERROR,
                ''
              )
              return
            }
            const listQuery = openChannel.createPreviousMessageListQuery()
            listQuery.limit = 20
            listQuery.reverse = true

            await listQuery.load((listMessages, error) => {
              if (error) {
                captureException(
                  error,
                  SENTRY_LOG.SENDBIRD,
                  'Error during fetch messages'
                )
              } else {
                setMessages((messages) => ({
                  ...messages,
                  [channelUrl]: listMessages,
                }))
                resolve(listMessages)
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
      }
    })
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
    } else {
      console.warn(`Couldn't fire analytics for send message`)
    }
  }
  const initSendBird = async (sendbird: SendBird.SendBirdInstance) => {
    if (
      !user?.id ||
      !conversations?.sb_user_access_token ||
      numberOfConnection > 0
    ) {
      return
    }
    const options = new SendBirdSyncManager.Options()
    options.messageCollectionCapacity = 2000
    options.maxFailedMessageCountPerChannel = 5

    try {
      await SendBirdSyncManager.setup(user.id, options)
      SendBird.setLogLevel(SendBird.LogLevel.NONE)
      const handler = new sendbird.ConnectionHandler()
      handler.onReconnectStarted = () => {
        SendBirdSyncManager.getInstance().pauseSync()
      }
      handler.onReconnectSucceeded = () => {
        SendBirdSyncManager.getInstance().resumeSync()
      }
      sendbird.addConnectionHandler(`${user.id}_handlerId`, handler)
      sendbird.connect(
        user.id,
        conversations?.sb_user_access_token?.toString(),
        async (user, error) => {
          if (error) {
            console.error('Sendbird connection error', error.message)
            captureException(
              error,
              SENTRY_LOG.SENDBIRD,
              'Sendbird connection error'
            )
            return
          }
          numberOfConnection++
          if (user) {
            setIsConnected(true)
          }
        }
      )
    } catch (error) {
      console.error('Error during setup SendBirdSyncManager: ', error)
      captureException(
        error as Error,
        SENTRY_LOG.SENDBIRD,
        'Error during setup SendBirdSyncManager'
      )
    }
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
        await queryClient.invalidateQueries(['Counters'])
      })
    })
  }

  const sendMessageByChannel = async (
    channelUrl: string,
    user: TUser,
    message: string
  ) => {
    if (!check(channelUrl)) {
      return false
    }
    sendbird.GroupChannel.getChannel(channelUrl, async (openChannel, error) => {
      if (error) {
        captureException(
          error as Error,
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
              error as Error,
              SENTRY_LOG.SENDBIRD,
              'Sending message error'
            )
            return false
          }

          mutatePushNotificationNewMessage({
            user_id: user?.id,
          })
          if (user) await sendMessageAnalytics(user)

          await Amplitude.logEventWithPropertiesAsync(AMPLITUDE_SEND_MESSAGE, {
            mode: user?.match_mode,
            location: user?.location,
          })
          fetchMessagesByChannelUrl(channelUrl).then(
            async (messagesForChannel) => {
              const messsagesWithUserIds = messagesForChannel?.map(
                (message) => {
                  return {
                    // eslint-disable-next-line
                    senderId: (message as any)['_sender'].userId,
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

          store.dispatch(getConversationsThunk())
        }
      )
    })
  }
  const clearSendbirdContext = () => {
    setMessages({})
    setCollections({})
    setChannels({})
    setIsConnected(false)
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
    if (!sendbird.currentUser) {
      captureException(
        new Error('Sendbird connection issue'),
        SENTRY_LOG.SENDBIRD_FETCH_MESSAGES_ERROR,
        ''
      )
      return false
    }
    return true
  }

  return (
    <SendBirdContextProvider
      value={{
        messages,
        channels,
        markAsRead,
        clearSendbirdContext,
        setUser,
        setConversations,
        conversations,
        fetchMessagesByChannelUrl,
        sendMessageByChannel,
      }}>
      {children}
    </SendBirdContextProvider>
  )
}

export { useSendbirdContext, SendbirdProvider }
