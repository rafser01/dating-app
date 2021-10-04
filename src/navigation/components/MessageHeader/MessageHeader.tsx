import React from 'react'
import {
  MessageHeaderContainer,
  MessageHeaderIcon,
  MessageHeaderTitle,
  MessageHeaderContent,
} from './MessageHeader.styled'
import BackIcon from '../../../assets/icons/back.png'
import { useConversationContext } from '../../../contexts/conversation'
import { ConversationMember } from '../../../models/conversation-member.model'
import { useSendbirdContext } from '../../../contexts/senbird'

export interface MessageHeaderProps {
  onBack: () => void
  params?: {
    user?: ConversationMember
  }
}

const MessageHeader = ({ onBack, params }: MessageHeaderProps) => {
  const { setSelectedUser } = useConversationContext()
  const { setCurrentUserChannel } = useSendbirdContext()

  const user = params && params.user
  const fullName = user && user?.nickname
  const title = fullName ? `${fullName}` : ''

  const handleBack = () => {
    setCurrentUserChannel('')
    setSelectedUser('')
    onBack()
  }

  return (
    <MessageHeaderContainer>
      <MessageHeaderContent onPress={handleBack}>
        <MessageHeaderIcon source={BackIcon} />
        <MessageHeaderTitle>{title}</MessageHeaderTitle>
      </MessageHeaderContent>
    </MessageHeaderContainer>
  )
}

export default MessageHeader
