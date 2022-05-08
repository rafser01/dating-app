import React, { useState, useEffect, useCallback } from 'react'
import SendBird from 'sendbird'
import { debounce } from 'lodash'
import AsyncStorage from '@react-native-async-storage/async-storage'
import SendBirdSyncManager from 'sendbird-syncmanager'
import { useQuery, useQueryClient } from 'react-query'
import { useMutation } from 'react-query'
import * as Amplitude from 'expo-analytics-amplitude'

import { pushNotificationNewMessage } from '../../fetchers/users'
import { TPushNotificationNewMessageRequest } from '../../fetchers/users.types'
import { getMe } from '../../fetchers/users'
import { TUser } from '../../fetchers/users.types'
import { createGenericContext } from '../../utils/create-generic-context'
import {
  SendBirdMessageParams,
  SendBirdContextType,
  SendBirdProviderProps,
} from './sendbird.types'
import { TConversationResponse } from '../../fetchers/conversations.types'
import { getConversations } from '../../fetchers/conversations'
import {
  AMPLITUDE_CONVERSATION,
  AMPLITUDE_SEND_MESSAGE,
} from '../../constants/amplitude'

const [useSendbirdContext, SendBirdContextProvider] =
  createGenericContext<SendBirdContextType>()

type TChannel = SendBird.GroupChannel
type TMessage =
  | SendBird.UserMessage
  | SendBird.FileMessage
  | SendBird.AdminMessage
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type TMessageCollection = any

const SendbirdProvider = ({ children }: SendBirdProviderProps) => {
  const queryClient = useQueryClient()

  const [sb, setSb] = useState<SendBird.SendBirdInstance | null>(null)
  const [isConnected, setIsConnected] = useState<boolean>(false)
  const [channels, setChannels] = useState<Record<string, TChannel>>({})
  const [collections, setCollections] = useState<
    Record<string, TMessageCollection>
  >({})
  const [messages, setMessages] = useState<Record<string, TMessage[]>>({})

  const { data: authUser } = useQuery<TUser, Error>(['Me'], () => getMe())
  const { data: conversationsData } = useQuery<TConversationResponse, Error>(
    ['Conversations'],
    () => getConversations()
  )

  const { mutate: mutatePushNotificationNewMessage } = useMutation(
    (body: TPushNotificationNewMessageRequest) =>
      pushNotificationNewMessage(body)
  )

  // create sb
  useEffect(() => {
    if (!conversationsData?.sb_app_id) {
      return
    }
    const sendbird = new SendBird({ appId: conversationsData.sb_app_id })
    if (!sendbird) {
      console.warn('No sendbird')
      return
    }

    SendBirdSyncManager.useReactNative(AsyncStorage)
    SendBirdSyncManager.sendBird = sendbird
    setSb(sendbird)
  }, [conversationsData?.sb_app_id])

  // init sb
  useEffect(() => {
    if (!authUser?.id || !sb) {
      return
    }
    if (!isConnected) {
      initSendBird(sb)
    }
  }, [authUser?.id, sb])

  const fetchMessages = async (channel: SendBird.GroupChannel) => {
    if (!channel) {
      return
    }

    // messages
    const listQuery = channel.createPreviousMessageListQuery()
    listQuery.limit = 30
    listQuery.reverse = true
    listQuery.load((listMessages, error) => {
      setMessages((messages) => ({
        ...messages,
        [channel.url]: listMessages,
      }))
      if (error) {
        console.error('Error during fetch messages: ', error)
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

  const initSendBird = useCallback(
    async (sendbird: SendBird.SendBirdInstance) => {
      if (!authUser?.id || !conversationsData?.sb_user_access_token) {
        return
      }
      const options = new SendBirdSyncManager.Options()
      options.messageCollectionCapacity = 2000
      options.maxFailedMessageCountPerChannel = 5
      try {
        await SendBirdSyncManager.setup(authUser.id, options)
        console.info('SyncManager set up done')
        SendBird.setLogLevel(SendBird.LogLevel.NONE)
        const handler = new sendbird.ConnectionHandler()
        handler.onReconnectStarted = () => {
          SendBirdSyncManager.getInstance().pauseSync()
        }
        handler.onReconnectSucceeded = () => {
          SendBirdSyncManager.getInstance().resumeSync()
        }
        sendbird.addConnectionHandler(`${authUser.id}_handlerId`, handler)
        sendbird.connect(
          authUser.id,
          conversationsData.sb_user_access_token,
          async (user, error) => {
            if (user) {
              setIsConnected(true)
              await fetchChannels(sendbird)
            }
            if (error) {
              console.error(error.message)
              return
            }
          }
        )
      } catch (error) {
        console.error('Error during setup SendBirdSyncManager: ', error)
      }
    },
    [authUser?.id, conversationsData?.sb_user_access_token]
  )

  const sendMessage = useCallback(
    async ({
      channelUrl,
      message,
      conversationUser,
    }: SendBirdMessageParams) => {
      if (!sb) {
        console.warn('No sendbird')
        return
      }

      const collection = collections[channelUrl]
      if (!collection) {
        console.warn('No collection')
        return
      }

      const channel = channels[channelUrl]
      if (!channel) {
        console.warn('No channel')
        return
      }

      const params = new sb.UserMessageParams()
      params.message = message
      const pendingMessage = channel.sendUserMessage(
        params,
        (message, error) => {
          mutatePushNotificationNewMessage({
            user_id: conversationUser.id,
          })
          Amplitude.logEventWithPropertiesAsync(AMPLITUDE_SEND_MESSAGE, {
            mode: conversationUser.match_mode,
            location: conversationUser.location,
          })
          if (messages[channelUrl]?.length == 4) {
            Amplitude.logEventWithPropertiesAsync(AMPLITUDE_CONVERSATION, {
              mode: conversationUser.match_mode,
              location: conversationUser.location,
            })
          }
          fetchMessages(channel)
          queryClient.invalidateQueries(['Conversations'])
          collection.handleSendMessageResponse(error, message)
        }
      )
      await collection.appendMessage(pendingMessage)
      await channel.markAsRead(() => {
        queryClient.invalidateQueries(['Counters'])
      })
    },
    [sb, channels, collections]
  )

  const clearSendbirdContext = () => {
    setMessages({})
    setCollections({})
    setChannels({})
    setIsConnected(false)
    setSb(null)
  }

  return (
    <SendBirdContextProvider
      value={{
        messages,
        channels,
        sendMessage,
        fetchChannels,
        fetchMessages,
        clearSendbirdContext,
      }}>
      {children}
    </SendBirdContextProvider>
  )
}

export { useSendbirdContext, SendbirdProvider }
