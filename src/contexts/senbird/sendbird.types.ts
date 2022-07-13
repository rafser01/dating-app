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
  markAsRead: (channelUrl: string) => void
  clearSendbirdContext: () => void
  setUser: (v: TUser) => void
  setConversations: (value: TConversationResponse) => void
  conversations: object | null | undefined
  fetchChannels: (sendbird: SendBird.SendBirdInstance) => void
  fetchMessagesByChannelUrl: (channelUrl: string) => void
  sendMessageByChannel: (channelUrl: string, user: TUser, message: string) => void
}

export type SendBirdProviderProps = {
  children: ReactNode
}
