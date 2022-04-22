import { ReactNode } from 'react'
import {
  TConversationMember,
  TConversationResponse,
} from '../../fetchers/conversations.types'
import { TUser } from '../../fetchers/users.types'

export interface SendBirdCredentials {
  sb_app_id: string
  sb_user_access_token: string
}

export interface SendBirdMessageParams {
  channelUrl: string
  message: string
  recipientUserId: string
}

export type SendBirdContextType = {
  sendBirdCredentials: SendBirdCredentials | null
  messages: Record<
    string,
    (SendBird.UserMessage | SendBird.FileMessage | SendBird.AdminMessage)[]
  >
  currentChannel: string | null
  channels: Record<string, SendBird.GroupChannel>
  updateSendBirdCredentials: (credentials: SendBirdCredentials) => void
  sendMessage: (message: SendBirdMessageParams) => void
  setMessages: (
    messages: Record<
      string,
      (SendBird.UserMessage | SendBird.FileMessage | SendBird.AdminMessage)[]
    >
  ) => void
  fetchMessages: (channel: SendBird.GroupChannel) => void
  setCurrentUserChannel: (channelUrl: string) => void
  clearSendbirdContext: () => void
  sbUserChannelsUnreadCount: () => void
  fetchMatches: () => void
  fetchLikes: () => void
  sbUserChannelsUnreadCounts: number | undefined
  conversationsData: TConversationResponse | undefined
  interestedUsersData: TUser[] | undefined
  matchList: TConversationMember[]
}

export type SendBirdProviderProps = {
  children: ReactNode
}
