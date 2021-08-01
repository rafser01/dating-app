import React, { useState } from 'react'
import { useHttp } from '../../hooks/use-http/use-http'
import { createGenericContext } from '../../utils/create-generic-context'
import {
  ConversationContextType,
  ConversationProviderProps,
} from './conversation.types'
import { Conversation } from '../../models/conversation.model'
import conversationService from '../../api/conversation'
import { ConversationResponse } from '../../api/conversation/conversation.types'
import { useSendbirdContext } from '../senbird'

const [useConversationContext, ConversationContextProvider] =
  createGenericContext<ConversationContextType>()

const ConversationProvider = ({ children }: ConversationProviderProps) => {
  const { updateSendBirdCredentials } = useSendbirdContext()
  const [selectedUser, setSelectedUser] = useState<string>('')
  const [conversations, setConversations] = useState<
    Conversation[] | undefined
  >()

  const [getConversationsRequest, { loading: loadingConversations }] = useHttp<
    ConversationResponse,
    void
  >(conversationService.getConversations)

  const getConversations = async () => {
    const data = await getConversationsRequest()
    const { sb_app_id, sb_user_access_token } = data
    updateSendBirdCredentials({
      sb_app_id,
      sb_user_access_token,
    })
    setConversations(data.data)
    return data.data
  }
  const updateSelectedUser = async (userId: string) => {
    setSelectedUser(userId)
  }

  return (
    <ConversationContextProvider
      value={{
        conversations,
        getConversations,
        loadingConversations,
        selectedUser,
        updateSelectedUser,
      }}>
      {children}
    </ConversationContextProvider>
  )
}

export { useConversationContext, ConversationProvider }
