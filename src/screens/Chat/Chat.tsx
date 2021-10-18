import React, { useEffect, useState } from 'react'
import { IMessage } from 'react-native-gifted-chat'
import { ChatProps } from '.'
import { useAuthContext } from '../../contexts/auth'
import { useSendbirdContext } from '../../contexts/senbird'
import formatMessages from '../../utils/format-messages'
import MessageList from '../Matches/components/MessageList'
import { ChatContainer } from './Chat.styled'

const ChatScreen = ({ navigation }: ChatProps) => {
  const { user } = useAuthContext()
  const { messages, currentChannel, fetchMessages, channels } =
    useSendbirdContext()
  const [previousMessages, setPreviousMessages] = useState<IMessage[]>([])

  useEffect(() => {
    const refetchData = navigation.addListener('focus', async () => {
      if (currentChannel) {
        fetchMessages(channels[currentChannel])
      }
    })
    return refetchData
  }, [navigation])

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
