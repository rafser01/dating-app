import React, { useEffect } from 'react'

import { useSendbirdContext } from '../../contexts/senbird'
import MessageList from '../../components/MessageList'
import { ChatContainer } from './Chat.styled'

import { useSelector } from 'react-redux'
import { RootState } from '../../store'

const ChatScreen = () => {
  const { user } = useSelector((state: RootState) => state.auth)
  const { conversations, conversation } = useSelector(
    (state: RootState) => state.matches
  )
  const { setUser, setConversations } = useSendbirdContext()

  useEffect(() => {
    if (user) {
      setUser(user)
    }
    if (conversations) {
      setConversations(conversations)
    }
  }, [user?.id, conversations?.data?.length])

  return (
    <ChatContainer>
      {user && <MessageList authUser={user} conversation={conversation} />}
    </ChatContainer>
  )
}

export default ChatScreen
