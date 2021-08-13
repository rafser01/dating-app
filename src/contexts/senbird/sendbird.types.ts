import { ReactNode } from 'react'

import {
  SendBirdCredentials,
  SendBirdMessageParams,
} from '../../models/sendbird.model'

export type SendBirdContextType = {
  sendBirdCredentials?: SendBirdCredentials
  currentChannel: string | null
  messages?: Record<string, (SendBird.UserMessage | SendBird.FileMessage | SendBird.AdminMessage)[]> 
  collections: Record<string, unknown>
  channels:  Record<string, SendBird.GroupChannel>
  updateSendBirdCredentials: (credentials: SendBirdCredentials) => void
  sendMessage: (message: SendBirdMessageParams) => void
  fetchMessages: (channel: SendBird.GroupChannel) => void
  setCurrentUserChannel: (channelUrl: string) => void
}

export type SendBirdProviderProps = {
  children: ReactNode
}
