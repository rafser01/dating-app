import React, { useState, useEffect, useCallback } from 'react'
import SendBird from 'sendbird'
import AsyncStorage from '@react-native-async-storage/async-storage'
import SendBirdSyncManager from 'sendbird-syncmanager'
import { useQueryClient } from 'react-query'
import { useMutation } from 'react-query'
import * as Amplitude from 'expo-analytics-amplitude'

import { pushNotificationNewMessage } from '../../fetchers/users'
import { TPushNotificationNewMessageRequest } from '../../fetchers/users.types'
import { TUser } from '../../fetchers/users.types'
import { createGenericContext } from '../../utils/create-generic-context'
import {
  SendBirdMessageParams,
  SendBirdContextType,
  SendBirdProviderProps,
} from './sendbird.types'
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
import { SENTRY_LOG } from '../../constants/sentryLog'
import { AppEventsLogger } from 'react-native-fbsdk-next'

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
  const [collections, setCollections] = useState<
    Record<string, TMessageCollection>
  >({})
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
  }, [conversations?.sb_app_id])

  // init sb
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

  const fetchMessages = async (channel: SendBird.GroupChannel) => {
    try {
      if (!channel) {
        return
      }

      // messages
      const listQuery = channel.createPreviousMessageListQuery()
      listQuery.limit = 30
      listQuery.reverse = true

      const listMessages = await listQuery.load((listMessages, error) => {
        if (error) {
          console.error('Error during fetch messages: ', error)
          captureException(
            error,
            SENTRY_LOG.SENDBIRD,
            'Error during fetch messages'
          )
        } else {
          setMessages((messages) => ({
            ...messages,
            [channel.url]: listMessages,
          }))
        }
      })

      // collection handlers
      const collection = new SendBirdSyncManager.MessageCollection(channel)
      const handler =
        new SendBirdSyncManager.MessageCollection.CollectionHandler()
      collection.limit = 100
      collection.setCollectionHandler(handler)

      // collections
      setCollections((collections) => ({
        ...collections,
        [channel.url]: collection,
      }))

      // channels
      setChannels((channels) => ({
        ...channels,
        [channel.url]: channel,
      }))

      return listMessages
    } catch (error) {
      console.error('error fetch message ', error)
      captureException(
        error as Error,
        SENTRY_LOG.SENDBIRD,
        'error fetch message'
      )
    }
  }

  const fetchChannels = async (sendbird: SendBird.SendBirdInstance) => {
    if (!sendbird) {
      return
    }

    const listQuery = sendbird.GroupChannel.createMyGroupChannelListQuery()
    listQuery.includeEmpty = true
    listQuery.limit = 50
    listQuery.memberStateFilter = 'joined_only'
    const collection = new SendBirdSyncManager.ChannelCollection(listQuery)
    const handler =
      new SendBirdSyncManager.ChannelCollection.CollectionHandler()

    if (handler) {
      handler.onChannelEvent = (action, channels) => {
        switch (action) {
          case 'insert':
            channels.map(async (channel) => await fetchMessages(channel))
            break
          case 'update':
            break
          case 'move':
            break
        }
      }
      collection.setCollectionHandler(handler)
      collection.fetch()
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
            await fetchChannels(sendbird)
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
   * @param channel
   * @returns
   */
  const markAsRead = async (channel: SendBird.GroupChannel) =>
    await channel.markAsRead(() => {
      queryClient.invalidateQueries(['Counters'])
    })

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

  const sendMessage = useCallback(
    async ({
      channelUrl,
      message,
      conversationUser,
    }: SendBirdMessageParams) => {
      if (!sendbird) {
        console.warn('No sendbird')
        captureException(
          new Error('Sendbird failed to initialize'),
          SENTRY_LOG.SENDBIRD,
          ''
        )
        return
      }

      const collection = collections[channelUrl]
      if (!collection) {
        console.warn('No collection')
        captureException(new Error('No collection'), SENTRY_LOG.SENDBIRD, '')
        return
      }

      const channel = channels[channelUrl]
      if (!channel) {
        console.warn('No channel')
        captureException(new Error('No channel'), SENTRY_LOG.SENDBIRD, '')
        return
      }

      const params = new sendbird.UserMessageParams()
      params.message = message

      const pendingMessage = channel.sendUserMessage(
        params,
        async (message, error) => {
          console.log({ message, error })
          captureException(
            error as Error,
            SENTRY_LOG.SENDBIRD,
            'Sending message error'
          )
          if (!error && message) {
            mutatePushNotificationNewMessage({
              user_id: conversationUser?.id || 'unknown',
            })

            if (conversationUser) await sendMessageAnalytics(conversationUser)

            const messagesForChannel = await fetchMessages(channel)

            if (!messagesForChannel) {
              console.error("Couldn't fetch new messages")
              return
            }

            const messsagesWithUserIds = messagesForChannel.map((message) => {
              return {
                // eslint-disable-next-line
                senderId: (message as any)['_sender'].userId,
                // eslint-disable-next-line
                message: (message as any)['message'],
              }
            })

            // 2 since first message is system generated
            if (messsagesWithUserIds?.length == 2) {
              await Amplitude.logEventWithPropertiesAsync(
                AMPLITUDE_INITIATE_NEW_CONVO,
                {
                  mode: conversationUser?.match_mode,
                  location: conversationUser?.location,
                }
              )
            }
            // Calculate number of exchanges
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
                        mode: conversationUser?.match_mode,
                        location: conversationUser?.location,
                      }
                    )

                    break
                  }
                }
              }

              console.log({ numExchanges })
            }
            store.dispatch(getConversationsThunk())
            await queryClient.invalidateQueries(['Conversations'])
          } else {
            console.error(`Error sending message: ${error}`)
            captureException(
              error as Error,
              SENTRY_LOG.SENDBIRD,
              'Error sending message'
            )
          }
          collection.handleSendMessageResponse(error, message)
        }
      )

      await collection.appendMessage(pendingMessage)
    },
    [channels, collections]
  )

  const clearSendbirdContext = () => {
    setMessages({})
    setCollections({})
    setChannels({})
    setIsConnected(false)
  }
  return (
    <SendBirdContextProvider
      value={{
        messages,
        channels,
        sendMessage,
        fetchChannels,
        fetchMessages,
        markAsRead,
        clearSendbirdContext,
        setUser,
        setConversations,
        conversations,
      }}>
      {children}
    </SendBirdContextProvider>
  )
}

export { useSendbirdContext, SendbirdProvider }
