import React, { useRef, useState } from 'react'
import { Alert } from 'react-native'
import ActionSheet from 'react-native-actionsheet'
import { useNavigation } from '@react-navigation/native'

import { getReportReasons, reportOrUnmatchUser } from '../../../fetchers/grades'
import {
  TReportOrUnmatchUserResponse,
  TReportOrUnmatchUserRequest,
  TReportReasons,
} from '../../../fetchers/grades.types'
import {
  MessageHeaderContainer,
  MessageHeaderIcon,
  MessageHeaderTitle,
  MessageReportIcon,
  MessageHeaderWrapper,
  ImageWrapper,
} from './MessageHeader.styled'
import BackIcon from '../../../assets/icons/back.png'
import DotIcon from '../../../assets/icons/elipses.png'
import { TConversation } from '../../../fetchers/conversations.types'
import { useDispatch } from 'react-redux'
import { AppDispatch, RootState } from '../../../store'
import { removeConversation } from '../../../store/matches'
import { captureException } from '../../../utils/sentry'
import { useMutation, useQuery } from 'react-query'
import { useSelector } from 'react-redux'

export interface MessageHeaderProps {
  onBack: () => void
  params: {
    conversation: TConversation
  }
}

const MessageHeader = ({ onBack, params }: MessageHeaderProps) => {
  const navigation = useNavigation()
  const dispatch = useDispatch<AppDispatch>()

  const { data: reportReasonData } = useQuery<TReportReasons>(
    [`ReportReasons`],
    () => getReportReasons()
  )

  const [isVisibleReasons, setVisibleReasons] = useState<boolean>(false)
  const optionArray = ['Unmatch Only', 'Unmatch & Report', 'Report', 'Cancel']
  const [actionSheetData, setActionSheetData] = useState(optionArray)
  const [shouldUnmatch, setIsUnmatch] = useState<boolean>(false)
  const actionSheet = useRef<ActionSheet>(null)
  const resetActionSheet = () => {
    setIsUnmatch(false)
    setVisibleReasons(false)
    setActionSheetData(optionArray)
  }
  const showReasons = async () => {
    if (reportReasonData?.data) {
      setVisibleReasons(true)
      setActionSheetData([
        ...(reportReasonData?.data?.map((i) => i.text) || []),
        'Cancel',
      ])
      setTimeout(() => {
        actionSheet.current.show()
      }, 200)
    }
  }
  const handleReportActions = (index: number) => {
    const report = reportReasonData?.data[index]
    if (!report)
      return captureException(new Error('Report index out of bound'), '', '')
    if (!conversationUserChat) {
      return captureException(new Error('Conversation not found'), '', '')
    }
    const payload: TReportOrUnmatchUserRequest = {
      reported: true,
      user_id: conversationUserChat?.user_id,
      report_reason_id: report?.id,
    }
    if (shouldUnmatch) {
      payload.unmatched = true
    }
    mutateReportOrUnmatchGrade(payload)
    resetActionSheet()
  }

  const { user: authUser } = useSelector((state: RootState) => state.auth)
  const conversationUserChat = params.conversation.members.find(
    (member) => member.user_id !== authUser?.id
  )
  const { conversation } = params

  const handleBack = async () => {
    onBack()
  }

  const { mutate: mutateReportOrUnmatchGrade } = useMutation(
    (body: TReportOrUnmatchUserRequest) => reportOrUnmatchUser(body),
    {
      onSuccess: async (response: TReportOrUnmatchUserResponse) => {
        if (response?.unmatched && !response?.reported) {
          dispatch(removeConversation(conversation?.channel_url))
          Alert.alert('Submitted', 'Account successfully unmatched')

          navigation.navigate('MATCHES_SCREEN' as never)
        }
        if (response?.unmatched && response?.reported) {
          dispatch(removeConversation(conversation?.channel_url))
          Alert.alert(
            'Submitted',
            'Account successfully reported and unmatched'
          )
          navigation.navigate('MATCHES_SCREEN' as never)
        }
        if (!response?.unmatched && response?.reported) {
          Alert.alert('Submitted', 'Account successfully reported')
        }
      },
      onError: (error: Error) => {
        captureException(error, '', '')
      },
    }
  )

  const handleReportOrUnmatchUser = async (
    reported: boolean | undefined,
    unmatched: boolean | undefined
  ) => {
    if (!conversationUserChat) {
      return
    }
    if (conversationUserChat) {
      await mutateReportOrUnmatchGrade({
        reported: reported,
        unmatched: unmatched,
        user_id: conversationUserChat.user_id,
      })
    }
  }

  return (
    <MessageHeaderContainer>
      <MessageHeaderWrapper>
        <ImageWrapper onPress={handleBack}>
          <MessageHeaderIcon source={BackIcon} />
          <MessageHeaderTitle onPress={handleBack}>
            {conversationUserChat?.nickname}
          </MessageHeaderTitle>
        </ImageWrapper>
        <ImageWrapper
          onPress={() => {
            actionSheet.current.show()
          }}>
          <MessageReportIcon source={DotIcon} />
        </ImageWrapper>
      </MessageHeaderWrapper>

      <ActionSheet
        ref={actionSheet}
        title={'Report'}
        options={actionSheetData}
        cancelButtonIndex={actionSheetData.length - 1}
        destructiveButtonIndex={actionSheetData.length - 1}
        onPress={(index: number) => {
          const reportAction = () => {
            if (isVisibleReasons) {
              return handleReportActions(index)
            } else {
              if (index == 1) {
                setIsUnmatch(true)
              }
              return showReasons()
            }
          }
          if (index == actionSheetData.length - 1) {
            return resetActionSheet()
          }
          switch (index) {
            case 0:
              // Unmatch
              if (!isVisibleReasons) {
                Alert.alert(
                  'Are you sure?',
                  'Are you sure you want to unmatch user?',
                  [
                    {
                      text: 'Cancel',
                      style: 'cancel',
                    },
                    {
                      text: 'OK',
                      onPress: () => {
                        handleReportOrUnmatchUser(undefined, true)
                      },
                    },
                  ]
                )
              } else {
                reportAction()
              }

              break
            default:
              reportAction()
              break
          }
        }}
      />
    </MessageHeaderContainer>
  )
}

export default MessageHeader
