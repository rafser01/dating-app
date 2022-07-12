import React, { useEffect, useState } from 'react'
import { IMessage } from 'react-native-gifted-chat'

import { useSendbirdContext } from '../../contexts/senbird'
import formatMessages from '../../utils/format-messages'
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
    fetchMessages,
    channels,
    setUser,
    setConversations,
    markAsRead,
  } = useSendbirdContext()
  const [previousMessages, setPreviousMessages] = useState<IMessage[]>([])

  const dispatch = useDispatch<AppDispatch>()

  useEffect(() => {
    const channel = channels[conversation.channel_url]
    if (channel) {
      fetchMessages(channel)
      markAsRead(channel)
    }
  }, [conversation?.channel_url, conversation])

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
    if (messages && conversation.channel_url) {
      setPreviousMessages(formatMessages(messages[conversation.channel_url]))
    }
  }, [messages, conversation.channel_url])

  return (
    <ChatContainer>
      {user && (
        <MessageList
          authUser={user}
          conversation={conversation}
          previousMessages={previousMessages}
        />
      )}
    </ChatContainer>
  )
}

export default ChatScreen
