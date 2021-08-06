import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import {
  MessageHeaderContainer,
  MessageHeaderIcon,
  MessageHeaderTitle,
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
  const { updateSelectedUser } = useConversationContext()
  const { setCurrentUserChannel } = useSendbirdContext()
  const user = params && params.user
  const fullName = user && user?.nickname

  const title = fullName ? `${fullName}` : ''

  const handleBack = () => {
    onBack()
    updateSelectedUser('')
    setCurrentUserChannel('')
  }
  return (
    <SafeAreaView>
      <MessageHeaderContainer onPress={handleBack}>
        <MessageHeaderIcon source={BackIcon} />
        <MessageHeaderTitle>{title}</MessageHeaderTitle>
      </MessageHeaderContainer>
    </SafeAreaView>
  )
}

export default MessageHeader
