import React, { useState } from 'react'
import {
  SendBirdCredentials,
  SendBirdMessageParams,
} from '../../models/sendbird.model'
import { createGenericContext } from '../../utils/create-generic-context'
import { SendBirdContextType, SendBirdProviderProps } from './sendbird.types'
import SendBird from 'sendbird'
import { logger } from '../../utils/logger'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useEffect } from 'react'
import { useAuthContext } from '../auth'
import SendBirdSyncManager from 'sendbird-syncmanager'

const [useSendbirdContext, SendBirdContextProvider] =
  createGenericContext<SendBirdContextType>()

const collections: Record<string, unknown> = {}

const SendbirdProvider = ({ children }: SendBirdProviderProps) => {
  const { user } = useAuthContext()
  const [currentChannel, setCurrentChannel] = useState<string | null>(null)
  const [sendBirdCredentials, setSendBirdCredentials] =
    useState<SendBirdCredentials | null>(null)
  const [channels, setChannels] = useState<
    Record<string, SendBird.GroupChannel>
  >({})
  const [messages, setMessages] = useState<
    Record<
      string,
      (SendBird.UserMessage | SendBird.FileMessage | SendBird.AdminMessage)[]
    >
  >({})
  const [sb, setSb] = useState<SendBird.SendBirdInstance>()

  const [isConnected, setIsConnected] = useState<boolean>(false)

  useEffect(() => {
    if (sendBirdCredentials && user && user.id) {
      const sendbird = new SendBird({ appId: sendBirdCredentials.sb_app_id })
      if (sendbird) {
        SendBirdSyncManager.useReactNative(AsyncStorage)
        SendBirdSyncManager.sendBird = sendbird
        setSb(sendbird)
      }
      if (!isConnected) {
        sendBirdInitialization(user.id, sendbird, sendBirdCredentials)
      }
    }
  }, [sendBirdCredentials, user])

  const sendBirdInitialization = (
    userId: string,
    sb: SendBird.SendBirdInstance,
    sendBirdCredentials: SendBirdCredentials
  ) => {
    const options = new SendBirdSyncManager.Options()
    options.messageCollectionCapacity = 2000
    options.maxFailedMessageCountPerChannel = 5
    SendBirdSyncManager.setup(userId, options)
      .then(() => {
        logger.info('SyncManager set up done')
        if (sb) {
          // Log level and connection handler
          SendBird.setLogLevel(SendBird.LogLevel.NONE)
          const handler = new sb.ConnectionHandler()
          handler.onReconnectStarted = () => {
            SendBirdSyncManager.getInstance().pauseSync()
          }
          handler.onReconnectSucceeded = () => {
            SendBirdSyncManager.getInstance().resumeSync()
          }
          sb.addConnectionHandler(`${userId}_handlerId`, handler)
          // Connect to sendbird
          if (sendBirdCredentials) {
            sb.connect(
              userId,
              sendBirdCredentials.sb_user_access_token,
              async (user, error) => {
                if (user) {
                  setIsConnected(true)
                  await fetchConversations(sb)
                }
                if (error) {
                  logger.warn(error.message)
                  return
                }
              }
            )
          }
        }
      })
      .catch((err) => {
        logger.error(err)
      })
  }

  // Fetch conversations once connected
  const fetchConversations = async (sb: SendBird.SendBirdInstance) => {
    if (sb) {
      const listQuery = sb.GroupChannel.createMyGroupChannelListQuery()
      listQuery.includeEmpty = true
      listQuery.memberStateFilter = 'joined_only'
      const collection = new SendBirdSyncManager.ChannelCollection(listQuery)
      const handler =
        new SendBirdSyncManager.ChannelCollection.CollectionHandler()
      handler.onChannelEvent = (action, conversations) => {
        switch (action) {
          case 'insert':
            conversations.map(
              async (conversation) => await fetchMessages(conversation)
            )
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

  const fetchMessages = async (channel: SendBird.GroupChannel) => {
    if (channel) {
      const collection = new SendBirdSyncManager.MessageCollection(channel)
      const handler =
        new SendBirdSyncManager.MessageCollection.CollectionHandler()
      collection.limit = 1000
      const listQuery = channel.createPreviousMessageListQuery()
      listQuery.reverse = true
      listQuery.load((listMessages) => {
        setMessages((messages) => ({
          ...messages,
          [channel.url]: listMessages,
        }))
      })
      // Add here handler events
      collection.setCollectionHandler(handler)
      collections[channel.url] = collection
      setChannels((channels) => ({
        ...channels,
        [channel.url]: channel,
      }))
    }
  }

  const updateSendBirdCredentials = (credentials: SendBirdCredentials) => {
    setSendBirdCredentials(credentials)
  }

  const sendMessage = async ({
    channelUrl,
    message,
  }: SendBirdMessageParams) => {
    if (sb) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const collection: any = collections[channelUrl]
      const channel = channels[channelUrl]
      if (channel && collection) {
        const params = new sb.UserMessageParams()
        params.message = message
        const pendingMessage = channel.sendUserMessage(
          params,
          (message, error) => {
            collection.handleSendMessageResponse(error, message)
          }
        )
        await collection.appendMessage(pendingMessage)
      }
    }
  }

  const setCurrentUserChannel = (channelUrl: string) => {
    setCurrentChannel(channelUrl)
  }

  const clearSendbirdContext = () => {
    setCurrentChannel(null)
    setSendBirdCredentials(null)
    setMessages({})
    setIsConnected(false)
  }

  return (
    <SendBirdContextProvider
      value={{
        sendBirdCredentials,
        messages,
        channels,
        currentChannel,
        setMessages,
        updateSendBirdCredentials,
        sendMessage,
        setCurrentUserChannel,
        fetchMessages,
        clearSendbirdContext,
      }}>
      {children}
    </SendBirdContextProvider>
  )
}

export { useSendbirdContext, SendbirdProvider }
