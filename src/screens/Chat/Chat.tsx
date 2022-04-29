import React, { useEffect, useState } from 'react'
import { IMessage } from 'react-native-gifted-chat'
import { useQuery } from 'react-query'

import { useSendbirdContext } from '../../contexts/senbird'
import useInterval from '../../hooks/use-interval'
import formatMessages from '../../utils/format-messages'
import MessageList from '../../components/MessageList'
import { ChatContainer } from './Chat.styled'
import { getMe } from '../../fetchers/users'
import { TUser } from '../../fetchers/users.types'
import { TConversation } from '../../fetchers/conversations.types'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ChatScreen = ({ route }: any) => {
  const { data: authUser } = useQuery<TUser, Error>(['Me'], () => getMe())
  const conversation: TConversation = route.params.conversation

  const { messages, fetchMessages, channels } = useSendbirdContext()
  const [previousMessages, setPreviousMessages] = useState<IMessage[]>([])

  // TODO use handler and subscribtion callback instead poling
  useInterval(() => {
    const channel = channels[conversation.channel_url]
    if (channel) {
      fetchMessages(channel)
    }
  }, 5000)

  useEffect(() => {
    if (messages && conversation.channel_url) {
      setPreviousMessages(formatMessages(messages[conversation.channel_url]))
    }
  }, [messages, conversation.channel_url])

  return (
    <ChatContainer>
      {authUser && (
        <MessageList
          authUser={authUser}
          conversation={conversation}
          previousMessages={previousMessages}
        />
      )}
    </ChatContainer>
  )
}

export default ChatScreen
