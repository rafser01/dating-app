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
import { useGradeContext } from '../../../contexts/grade'
import messageHandler from '../../../utils/message-handler'
import { UpsertGradeResponse } from '../../../api/grade'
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

  const { upsertGrade } = useGradeContext()

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const actionSheet: any = useRef<ActionSheet>(null)
  const optionArray = ['Report', 'Cancel']

  const handleReportUser = async () => {
    if (!user) {
      return
    }
    if (user) {
      await upsertGrade({
        reported: true,
        recipient_user_id: user.user_id,
        liked: false,
      })
        .then((user_reported: UpsertGradeResponse) => {
          if (user_reported?.reported) {
            Alert.alert('Submitted', 'Account successfully reported')
            setSelectedUser('')
          }
        })
        .catch((err) => {
          messageHandler.danger(err.message)
        })
    }
  }

  const showActionSheet = async () => {
    if (!user) {
      return
    }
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
          handleReportUser()
        }}
      />
    </MessageHeaderContainer>
  )
}

export default MessageHeader
