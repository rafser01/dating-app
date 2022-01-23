import React, { useEffect, useRef, useState } from 'react'
import { Alert, View } from 'react-native'
import ActionSheet from 'react-native-actionsheet'
import { useMutation } from 'react-query'

import { upsertGrade } from '../../../fetchers/grades'
import {
  TUpsertGradeRequest,
  TUpsertGradeResponse,
} from '../../../fetchers/grades.types'
import {
  MessageHeaderContainer,
  MessageHeaderIcon,
  MessageHeaderTitle,
  MessageHeaderContent,
  MessageReportIcon,
} from './MessageHeader.styled'
import BackIcon from '../../../assets/icons/back.png'
import { TConversationMember } from '../../../fetchers/conversations.types'
import { useSendbirdContext } from '../../../contexts/senbird'
import DotIcon from '../../../assets/icons/elipses.png'
import messageHandler from '../../../utils/message-handler'
import { storage } from '../../../utils/storage'

export interface MessageHeaderProps {
  onBack: () => void
  params?: {
    user?: TConversationMember
  }
}

const MessageHeader = ({ onBack, params }: MessageHeaderProps) => {
  const [confirmMode, setConfirmMode] = useState<number | undefined>()
  const { setCurrentUserChannel } = useSendbirdContext()

  const user = params && params.user

  const [userNickName, setUserNickName] = useState<string | null>()

  useEffect(() => {
    getUserNickName()
  }, [user])

  const getUserNickName = async () => {
    if (user) {
      if (user?.nickname === 'None') {
        const channel_url = user?.channel_url
        if (channel_url) {
          const storeNickName =
            channel_url && (await storage.getString(channel_url))
          setUserNickName(storeNickName)
        }
      } else {
        setUserNickName(user?.nickname)
      }
    }
  }

  const handleBack = () => {
    setCurrentUserChannel('')
    onBack()
  }

  const { mutate: mutateUpsertGrade } = useMutation(
    (body: TUpsertGradeRequest) => upsertGrade(body),
    {
      onSuccess: async (response: TUpsertGradeResponse) => {
        if (response?.reported) {
          Alert.alert('Submitted', 'Account successfully reported')
        }
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err: any) => {
        messageHandler.danger(JSON.stringify(err.response.data), false)
      },
    }
  )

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
      await mutateUpsertGrade({
        reported: true,
        recipient_user_id: user.user_id,
        liked: false,
      })
    }
  }

  return (
    <MessageHeaderContainer>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <MessageHeaderContent onPress={handleBack}>
          <MessageHeaderIcon source={BackIcon} />
          <MessageHeaderTitle>{userNickName}</MessageHeaderTitle>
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
                actionSheet?.current.show()
                break
              case 2:
                // Report
                handleReportUser()
                break
              case 3:
                // Cancel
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
