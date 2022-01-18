import React, { Dispatch, SetStateAction, useRef, useState } from 'react'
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
// import { useRoute } from '@react-navigation/native'

export interface MessageHeaderProps {
  onBack: () => void
  params?: {
    user?: ConversationMember
  }
}

const MessageHeader = ({ onBack, params }: MessageHeaderProps) => {
  const [confirmMode, setConfirmMode] = useState<number | undefined>()
  const { setSelectedUser } = useConversationContext()
  const { setCurrentUserChannel } = useSendbirdContext()
  // setShowTab(false)
  // console.log('i am here now oooo')

  const user = params && params.user
  const fullName = user && user?.nickname
  const title = fullName ? `${fullName}` : ''

  const handleBack = () => {
    // setShowTab(true)
    setCurrentUserChannel('')
    setSelectedUser('')
    onBack()
  }

  const { upsertGrade } = useGradeContext()

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const actionSheet: any = useRef<ActionSheet>(null)
  const optionArray = ['Unmatch Only', 'Unmatch & Report', 'Report', 'Cancel']
  const confirmArray = [
    confirmMode === 1 ? 'Unmatch & Report' : 'Unmatch Only',
    'Cancel',
  ]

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

  return (
    <MessageHeaderContainer>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <MessageHeaderContent onPress={handleBack}>
          <MessageHeaderIcon source={BackIcon} />
          <MessageHeaderTitle>{title}</MessageHeaderTitle>
        </MessageHeaderContent>
        <MessageHeaderContent
          onPress={() => {
            actionSheet.current.show()
          }}>
          <MessageReportIcon source={DotIcon} />
        </MessageHeaderContent>
      </View>

      <ActionSheet
        ref={actionSheet}
        title={confirmMode !== undefined ? 'Are you sure?' : 'Actions'}
        options={confirmMode !== undefined ? confirmArray : optionArray}
        cancelButtonIndex={confirmMode !== undefined ? 1 : 3}
        destructiveButtonIndex={confirmMode !== undefined ? 1 : 3}
        onPress={(index: number) => {
          if (confirmMode !== undefined) {
            switch (index) {
              case 0:
                // TODO
                setConfirmMode(undefined)
                actionSheet.current.hide()
                break
              case 1:
                setConfirmMode(undefined)
                break
              default:
                break
            }
          } else {
            switch (index) {
              case 0:
              case 1:
                // Unmatch and Unmatch & Report
                setConfirmMode(index)
                actionSheet.current.show()
                break
              case 2:
                // Report
                handleReportUser()
                break
              case 3:
                // Cancel
                actionSheet.current.hide()
                break
              default:
                break
            }
          }
        }}
      />
    </MessageHeaderContainer>
  )
}

export default MessageHeader
