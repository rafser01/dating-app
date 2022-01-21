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

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ChatScreen = ({ route }: any) => {
  const { data: user } = useQuery<TUser, Error>(['Me'], () => getMe())
  const avatarUrl = route.params?.avatar

  const { messages, currentChannel, fetchMessages, channels } =
    useSendbirdContext()
  const [previousMessages, setPreviousMessages] = useState<IMessage[]>([])

  useInterval(() => {
    if (currentChannel) {
      fetchMessages(channels[currentChannel])
    }
  }, 2000)

  useEffect(() => {
    if (messages && currentChannel) {
      setPreviousMessages(formatMessages(messages[currentChannel]))
    }
  }, [messages, currentChannel])

  return (
    <ChatContainer>
      {user && (
        <MessageList
          id={user.id}
          avatarUrl={avatarUrl}
          previousMessages={previousMessages}
        />
      )}
    </ChatContainer>
  )
}

export default ChatScreen
