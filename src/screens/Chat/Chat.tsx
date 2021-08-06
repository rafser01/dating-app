import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { IMessage } from 'react-native-gifted-chat'
import { useAuthContext } from '../../contexts/auth'
import { useSendbirdContext } from '../../contexts/senbird'
import formatMessages from '../../utils/format-messages'
import MessageList from '../Matches/components/MessageList'

const ChatScreen = () => {
  const { user } = useAuthContext()
  const { messages, currentChannel } = useSendbirdContext()
  const [previousMessages, setPreviousMessages] = useState<IMessage[] | null>(
    null
  )
  useEffect(() => {
    messages &&
      currentChannel &&
      setPreviousMessages(formatMessages(messages[currentChannel]))
  }, [messages, currentChannel])

  return (
    <View style={{ flex: 1 }}>
      {user && (
        <MessageList previousMessages={previousMessages} id={user?.id} />
      )}
    </View>
  )
}

export default ChatScreen
