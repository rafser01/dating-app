import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import {
  MessageHeaderContainer,
  MessageHeaderIcon,
  MessageHeaderTitle,
} from './MessageHeader.styled'
import BackIcon from '../../../assets/icons/back.png'

export interface MessageHeaderProps {
  onBack: () => void
}

const MessageHeader = ({ onBack }: MessageHeaderProps) => {
  const title = 'Amanda Shepherd'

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
