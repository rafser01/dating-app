import { ReactNode } from 'react'

export interface SendBirdCredentials {
  sb_app_id: string
  sb_user_access_token: string
}

export interface SendBirdMessageParams {
  channelUrl: string
  message: string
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
}

export type SendBirdProviderProps = {
  children: ReactNode
}
