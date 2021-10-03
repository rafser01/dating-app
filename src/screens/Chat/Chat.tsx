import React, { useEffect, useState } from 'react'
import { IMessage } from 'react-native-gifted-chat'
import { useAuthContext } from '../../contexts/auth'
import { useSendbirdContext } from '../../contexts/senbird'
import formatMessages from '../../utils/format-messages'
import MessageList from '../Matches/components/MessageList'
import { ChatContainer } from './Chat.styled'

const ChatScreen = () => {
  const { user } = useAuthContext()
  const { messages, currentChannel } = useSendbirdContext()
  const [previousMessages, setPreviousMessages] = useState<IMessage[]>([])

  useEffect(() => {
    if (messages && currentChannel) {
      setPreviousMessages(formatMessages(messages[currentChannel]))
    }
  }, [messages, currentChannel])

  return (
    <ChatContainer>
      {user && <MessageList id={user.id} previousMessages={previousMessages} />}
    </ChatContainer>
  )
}

export default ChatScreen
