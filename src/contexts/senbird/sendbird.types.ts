import { ReactNode } from 'react'
import { TConversation } from '../../fetchers/conversations.types'
import { TUser } from '../../fetchers/users.types'

export interface SendBirdCredentials {
  sb_app_id: string
  sb_user_access_token: string
}

export interface SendBirdMessageParams {
  channelUrl: string
  message: string
  conversationUser: TUser
}

export type SendBirdContextType = {
  messages: Record<
    string,
    (SendBird.UserMessage | SendBird.FileMessage | SendBird.AdminMessage)[]
  >
  channels: Record<string, SendBird.GroupChannel>
  matchList: TConversation[]
  sendMessage: (message: SendBirdMessageParams) => void
  fetchMessages: (channel: SendBird.GroupChannel) => void
  clearSendbirdContext: () => void
  // TODO: remove below
  sbUserChannelsUnreadCount: () => void
  fetchMatches: () => void
  fetchLikes: () => void
  sbUserChannelsUnreadCounts: number | undefined
  interestedUsersData: TUser[] | undefined
}

export type SendBirdProviderProps = {
  children: ReactNode
}
