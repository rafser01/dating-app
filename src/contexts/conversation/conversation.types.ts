import { ReactNode } from 'react'
import { Conversation } from '../../models/conversation.model'

export type ConversationContextType = {
  conversations?: Conversation[]
  getConversations: () => Promise<Conversation[]>
  loadingConversations: boolean
  selectedUser: string
  updateSelectedUser: (userId: string) => void
}

export type ConversationProviderProps = {
  children: ReactNode
}
