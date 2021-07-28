import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import {
  MessageHeaderContainer,
  MessageHeaderIcon,
  MessageHeaderTitle,
} from './MessageHeader.styled'
import BackIcon from '../../../assets/icons/back.png'
import { User } from '../../../models'

export interface MessageHeaderProps {
  onBack: () => void
  params?: {
    user?: User
  }
}

const MessageHeader = ({ onBack, params }: MessageHeaderProps) => {
  const user = params && params.user
  const fullName = `${user?.first_name ? user.first_name : ''} ${
    user?.last_name ? user.last_name : ''
  }`

  const title = fullName ? `${fullName}` : ''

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
