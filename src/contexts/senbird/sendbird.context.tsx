import React, { useState, useEffect } from 'react'
import SendBird from 'sendbird'
import { debounce } from 'lodash'
import AsyncStorage from '@react-native-async-storage/async-storage'
import SendBirdSyncManager from 'sendbird-syncmanager'
import { useQuery, useQueryClient } from 'react-query'
import { useMutation } from 'react-query'
import * as Amplitude from 'expo-analytics-amplitude'

import { pushNotificationNewMessage } from '../../fetchers/users'
import { TPushNotificationNewMessageRequest } from '../../fetchers/users.types'
import { getMe, getUserInterested } from '../../fetchers/users'
import { TUser } from '../../fetchers/users.types'
import { createGenericContext } from '../../utils/create-generic-context'
import {
  SendBirdCredentials,
  SendBirdMessageParams,
  SendBirdContextType,
  SendBirdProviderProps,
} from './sendbird.types'
import {
  TConversationResponse,
  TConversation,
} from '../../fetchers/conversations.types'
import { getConversations } from '../../fetchers/conversations'
import {
  AMPLITUDE_CONVERSATION,
  AMPLITUDE_SEND_MESSAGE,
} from '../../constants/amplitude'

const [useSendbirdContext, SendBirdContextProvider] =
  createGenericContext<SendBirdContextType>()

const collections: Record<string, unknown> = {}

const SendbirdProvider = ({ children }: SendBirdProviderProps) => {
  const queryClient = useQueryClient()
  const { data: user } = useQuery<TUser, Error>(['Me'], () => getMe())

  const { mutate: mutatePushNotificationNewMessage } = useMutation(
    (body: TPushNotificationNewMessageRequest) =>
      pushNotificationNewMessage(body)
  )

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

  const sendBirdInitialization = debounce(
    (
      userId: string,
      sb: SendBird.SendBirdInstance,
      sendBirdCredentials: SendBirdCredentials
    ) => {
      const options = new SendBirdSyncManager.Options()
      options.messageCollectionCapacity = 2000
      options.maxFailedMessageCountPerChannel = 5
      SendBirdSyncManager.setup(userId, options)
        .then(() => {
          console.info('SyncManager set up done')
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
                    console.warn(error.message)
                    return
                  }
                }
              )
            }
          }
        })
        .catch((err) => {
          console.error(err)
        })
    },
    300,
    {
      leading: true,
      trailing: false,
    }
  )

  // Fetch conversations once connected
  const fetchConversations = async (sb: SendBird.SendBirdInstance) => {
    if (sb) {
      const listQuery = sb.GroupChannel.createMyGroupChannelListQuery()
      listQuery.includeEmpty = true
      listQuery.memberStateFilter = 'joined_only'
      const collection = new SendBirdSyncManager.ChannelCollection(listQuery)
      const handler =
        new SendBirdSyncManager.ChannelCollection.CollectionHandler()
      if (handler) {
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

  const sendMessage = debounce(
    async ({
      channelUrl,
      message,
      conversationUser,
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
              const channel = channels[channelUrl]
              if (channel) {
                fetchMessages(channel)
              }
              queryClient.invalidateQueries(['Conversations'])
              collection.handleSendMessageResponse(error, message)
            }
          )
          await collection.appendMessage(pendingMessage)
          await channel.markAsRead()
        }
      }
    },
    300,
    {
      leading: true,
      trailing: false,
    }
  )

  const clearSendbirdContext = () => {
    setSendBirdCredentials(null)
    setMessages({})
    setIsConnected(false)
  }

  //unreadMessageCount
  const [sbUserChannelsUnreadCounts, setSbUserChannelsUnreadCounts] =
    useState<number>()
  const sbUserChannelsUnreadCount = async () => {
    if (sb) {
      await sb.getTotalUnreadMessageCount(function (count, error) {
        if (error) {
          return
        }
        setSbUserChannelsUnreadCounts(count)
      })
    }
  }

  //fetch user interests
  const { data: interestedUsersData, refetch: refetchInterestedUsers } =
    useQuery<TUser[], Error>(['UserInterested', user?.id], () =>
      getUserInterested()
    )

  const fetchLikes = async () => {
    await refetchInterestedUsers()
  }

  //fetch user matches
  const [matchList, setMatchList] = useState<TConversation[]>([])

  const { data: conversationsData, refetch: refetchConversations } = useQuery<
    TConversationResponse,
    Error
  >(['Conversations'], () => getConversations())

  const fetchMatches = async () => {
    await refetchConversations()
  }

  useEffect(() => {
    const channels = conversationsData?.data
    const sbAppId = conversationsData?.sb_app_id
    const sbUserAccessToken = conversationsData?.sb_user_access_token
    if (channels && channels.length > 0 && user) {
      setMatchList(
        channels.filter(
          (channel) =>
            !!channel.members.find((member) => member.user_id === user.id)
        )
      )
    }
    if (sbAppId && sbUserAccessToken) {
      updateSendBirdCredentials({
        sb_app_id: sbAppId,
        sb_user_access_token: sbUserAccessToken,
      })
    }
  }, [conversationsData, user])

  return (
    <SendBirdContextProvider
      value={{
        messages,
        channels,
        matchList,
        sendMessage,
        fetchMessages,
        clearSendbirdContext,
        // TODO: remove below
        sbUserChannelsUnreadCounts,
        sbUserChannelsUnreadCount,
        fetchMatches,
        interestedUsersData,
        fetchLikes,
      }}>
      {children}
    </SendBirdContextProvider>
  )
}

export { useSendbirdContext, SendbirdProvider }
