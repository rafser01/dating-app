import React, { useRef } from 'react'
import { Alert, View } from 'react-native'
import {
  MessageHeaderContainer,
  MessageHeaderIcon,
  MessageHeaderTitle,
  MessageHeaderContent,
  MessageReportIcon,
} from './MessageHeader.styled'
import BackIcon from '../../../assets/icons/back.png'
import { useConversationContext } from '../../../contexts/conversation'
import { ConversationMember } from '../../../models/conversation-member.model'
import { useSendbirdContext } from '../../../contexts/senbird'
import ActionSheet from 'react-native-actionsheet'
import DotIcon from '../../../assets/icons/elipses.png'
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

  const actionSheet: any = useRef<ActionSheet>(null)
  const optionArray = ['Report', 'Cancel']

  const showActionSheet = () => {
    //To show the Bottom ActionSheet
    actionSheet.current.show()
  }

  return (
    <MessageHeaderContainer>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <MessageHeaderContent onPress={handleBack}>
          <MessageHeaderIcon source={BackIcon} />
          <MessageHeaderTitle>{title}</MessageHeaderTitle>
        </MessageHeaderContent>
        <MessageHeaderContent onPress={showActionSheet}>
          <MessageReportIcon source={DotIcon} />
        </MessageHeaderContent>
      </View>

      <ActionSheet
        ref={actionSheet}
        title="Would you like to report this account?"
        options={optionArray}
        cancelButtonIndex={1}
        destructiveButtonIndex={1}
        onPress={() => {
          Alert.alert('Submitted', 'Account successfully reported')
        }}
      />
    </MessageHeaderContainer>
  )
}

export default MessageHeader
