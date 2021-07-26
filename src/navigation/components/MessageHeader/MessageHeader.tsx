import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import {
  MessageHeaderContainer,
  MessageHeaderIcon,
  MessageHeaderTitle,
} from './MessageHeader.styled'
import BackIcon from '../../../assets/icons/back.png'
import { Chat } from '../../../models/chat.model'

export interface MessageHeaderProps {
  onBack: () => void
  params?: {
    chat?: {
      item: Chat
    }
  }
}

const MessageHeader = ({ onBack, params }: MessageHeaderProps) => {
  const user = params && params.chat && params.chat.item
  const title = user ? `${user.firstName} ${user.lastName}` : ''

  return (
    <SafeAreaView>
      <MessageHeaderContainer onPress={onBack}>
        <MessageHeaderIcon source={BackIcon} />
        <MessageHeaderTitle>{title}</MessageHeaderTitle>
      </MessageHeaderContainer>
    </SafeAreaView>
  )
}

export default MessageHeader
