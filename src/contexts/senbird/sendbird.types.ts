import { ReactNode } from 'react'
import {
  AdminMessage,
  FileMessage,
  PreviousMessageListQuery,
  UserMessage,
} from 'sendbird'
import { TConversationResponse } from '../../fetchers/conversations.types'
import { TUser } from '../../fetchers/users.types'

export interface SendBirdMessageParams {
  channelUrl: string
  message: string
  conversationUser: TUser | undefined
}

export type SendBirdContextType = {
  messages: Record<string, SendbirdIncomingMessage[]>
  markAsRead: (channelUrl: string) => void
  clearMessagesFromRedux: () => void
  setUser: (v: TUser) => void
  setConversations: (value: TConversationResponse) => void
  conversations: object | null | undefined
  fetchMessagesByChannelUrl: (
    channelUrl: string
  ) => Promise<SendbirdIncomingMessage[]>
  sendMessageByChannel: (
    channelUrl: string,
    user: TUser,
    message: string
  ) => void
  initSendBird: () => Promise<boolean>
  saveMessages: (channelUrl: string, newMsgs: SendbirdIncomingMessage[]) => void
  listQuery?: PreviousMessageListQuery
}

export type SendBirdProviderProps = {
  children: ReactNode
}

export type SendbirdIncomingMessage = UserMessage | FileMessage | AdminMessage
