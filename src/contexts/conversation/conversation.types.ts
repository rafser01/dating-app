import { ReactNode } from 'react'
import { Conversation } from '../../models/conversation.model'

export type ConversationContextType = {
  conversations: Conversation[]
  getConversations: () => Promise<Conversation[]>
  loadingConversations: boolean
  selectedUser: string
  selectedAvatar: string | false | null
  setSelectedUser: (userId: string) => void
  setSelectedAvatar: (avatar: string | false | null) => void
  clearConversationContext: () => void
}

export type ConversationProviderProps = {
  children: ReactNode
}
