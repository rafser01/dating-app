import { ReactNode } from 'react'
import {
  SendBirdCredentials,
  SendBirdMessageParams,
} from '../../models/sendbird.model'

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
