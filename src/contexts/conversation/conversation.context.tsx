import React, { useState } from 'react'
import { useHttp } from '../../hooks/use-http/use-http'
import { createGenericContext } from '../../utils/create-generic-context'
import {
  ConversationContextType,
  ConversationProviderProps,
} from './conversation.types'
import { Conversation } from '../../models/conversation.model'
import conversationService from '../../api/conversation'

const [useConversationContext, ConversationContextProvider] =
  createGenericContext<ConversationContextType>()

const ConversationProvider = ({ children }: ConversationProviderProps) => {
  const [conversations, setConversations] = useState<
    Conversation[] | undefined
  >()

  const [getConversationsRequest, { loading: loadingConversations }] = useHttp<
    Conversation[],
    void
  >(conversationService.getConversations)

  const getConversations = async () => {
    const data = await getConversationsRequest()
    setConversations(data)
    return data
  }

  return (
    <ConversationContextProvider
      value={{
        conversations,
        getConversations,
        loadingConversations,
      }}>
      {children}
    </ConversationContextProvider>
  )
}

export { useConversationContext, ConversationProvider }
