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
  const [selectedAvatar, setSelectedAvatar] = useState<string | false | null>(
    null
  )
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [getConversationsRequest, { loading: loadingConversations }] = useHttp<
    ConversationResponse,
    void
  >(conversationService.getConversations)

  const getConversations = async () => {
    try {
      const res = await getConversationsRequest()
      updateSendBirdCredentials(res)
      const data = res.data
      setConversations(data)
      // data.forEach(chat => {
      //   Image.prefetch(chat.members[0].)
      // })
      return data
    } catch (err) {
      return []
    }
  }

  const clearConversationContext = () => {
    setSelectedUser('')
    setConversations([])
  }

  return (
    <ConversationContextProvider
      value={{
        conversations,
        getConversations,
        loadingConversations,
        selectedUser,
        selectedAvatar,
        setSelectedUser,
        setSelectedAvatar,
        clearConversationContext,
      }}>
      {children}
    </ConversationContextProvider>
  )
}

export { useConversationContext, ConversationProvider }
