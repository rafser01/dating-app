import React, { useEffect } from 'react'

import { useSendbirdContext } from '../../contexts/senbird'
import MessageList from '../../components/MessageList'
import { ChatContainer } from './Chat.styled'

import { TConversation } from '../../fetchers/conversations.types'
import { useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../../store'
import { useDispatch } from 'react-redux'
import { getConversationsThunk } from '../../store/matches'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ChatScreen = ({ route }: any) => {
  const { user } = useSelector((state: RootState) => state.auth)
  const { conversations } = useSelector((state: RootState) => state.matches)
  const conversation: TConversation = route.params.conversation
  const {
    messages,
    setUser,
    setConversations,
    markAsRead,
    fetchMessagesByChannelUrl,
  } = useSendbirdContext()

  const dispatch = useDispatch<AppDispatch>()

  useEffect(() => {
    if (conversation?.channel_url) {
      fetchMessagesByChannelUrl(conversation?.channel_url)
      markAsRead(conversation?.channel_url)
    }
  }, [conversation?.channel_url, conversation?.last_message])

  useEffect(() => {
    if (user) {
      setUser(user)
    }
    if (conversations) {
      setConversations(conversations)
    }
  }, [user?.id, conversations])

  useEffect(() => {
    dispatch(getConversationsThunk())
  }, [messages, conversation.channel_url])

  return (
    <ChatContainer>
      {user && <MessageList authUser={user} conversation={conversation} />}
    </ChatContainer>
  )
}

export default ChatScreen
