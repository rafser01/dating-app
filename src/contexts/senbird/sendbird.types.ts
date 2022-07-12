import { ReactNode } from 'react'
import { TConversationResponse } from '../../fetchers/conversations.types'
import { TUser } from '../../fetchers/users.types'

export interface SendBirdMessageParams {
  channelUrl: string
  message: string
  conversationUser: TUser | undefined
}

export type SendBirdContextType = {
  messages: Record<
    string,
    (SendBird.UserMessage | SendBird.FileMessage | SendBird.AdminMessage)[]
  >
  channels: Record<string, SendBird.GroupChannel>
  sendMessage: (message: SendBirdMessageParams) => void
  fetchMessages: (channel: SendBird.GroupChannel) => void
  markAsRead: (channel: SendBird.GroupChannel) => void
  clearSendbirdContext: () => void
  setUser: (v: TUser) => void
  setConversations: (value: TConversationResponse) => void
  conversations: object | null | undefined
  fetchChannels: (sendbird: SendBird.SendBirdInstance) => void
}

export type SendBirdProviderProps = {
  children: ReactNode
}
