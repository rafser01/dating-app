import { ReactNode } from 'react'

import {
  SendBirdCredentials,
  SendBirdMessageParams,
} from '../../models/sendbird.model'

export type SendBirdContextType = {
  sendBirdCredentials?: SendBirdCredentials
  messages?: Record<string, (SendBird.UserMessage | SendBird.FileMessage | SendBird.AdminMessage)[]> | []
  collections: Record<string, unknown>
  channels:  Record<string, SendBird.GroupChannel>
  updateSendBirdCredentials: (credentials: SendBirdCredentials) => void
  sendMessage: (message: SendBirdMessageParams) => void
}

export type SendBirdProviderProps = {
  children: ReactNode
}
