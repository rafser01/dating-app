import React, { useRef, useState } from 'react'
import { Alert, Image, StyleSheet, TouchableOpacity } from 'react-native'
import ActionSheet from '@alessiocancian/react-native-actionsheet'
import { useNavigation } from '@react-navigation/native'
import Entypo from 'react-native-vector-icons/Entypo'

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
  MessageHeaderWrapper,
  ImageWrapper,
} from './MessageHeader.styled'
import BackIcon from '../../../assets/icons/back.png'
import { useDispatch } from 'react-redux'
import { AppDispatch, RootState } from '../../../store'
import { removeConversation } from '../../../store/matches'
import { captureException } from '../../../utils/sentry'
import { useMutation, useQuery } from 'react-query'
import { useSelector } from 'react-redux'
import { OtherOptionModal } from './components/OtherOptionModal'
import { HIT_SLOP } from '../../../constants/staticValue'
import { RestyleText } from '../../../components/ReStyleText'
import { typography } from '../../../theme'

export interface MessageHeaderProps {
  onBack: () => void
}

const MessageHeader = ({ onBack }: MessageHeaderProps) => {
  const navigation = useNavigation()
  const dispatch = useDispatch<AppDispatch>()

  const { data: reportReasonData } = useQuery<TReportReasons>({
    queryKey: [`ReportReasons`],
    queryFn: () => getReportReasons(),
  })

  const [isVisibleReasons, setVisibleReasons] = useState<boolean>(false)
  const [optionText, setOptionText] = useState<string>('')
  const [isVisibleOtherModal, setVisibleOtherOption] = useState<boolean>(false)
  const optionArray = [
    'Unmatch Only',
    'Unmatch & Report',
    'Report',
    'Block',
    'Cancel',
  ]
  const [reportType, setReportType] = useState<number>()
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
        actionSheet?.current?.show()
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
    if (report.text == 'Other') {
      setVisibleOtherOption(true)
      return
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

  const handleOtherAction = () => {
    const report = reportReasonData?.data.filter((item) =>
      item.text.includes('Other')
    )[0]
    if (!conversationUserChat || !report) {
      return captureException(
        new Error('User id and report id required'),
        '',
        ''
      )
    }
    const payload: TReportOrUnmatchUserRequest = {
      reported: true,
      user_id: conversationUserChat?.user_id,
      report_reason_id: report?.id,
      report_text: optionText,
    }
    if (reportType == 1) {
      payload.unmatched = true
    }
    mutateReportOrUnmatchGrade(payload)
    resetActionSheet()
    setVisibleOtherOption(false)
  }

  const { user: authUser } = useSelector((state: RootState) => state.auth)
  const { conversation } = useSelector((state: RootState) => state.matches)
  const conversationUserChat = conversation?.members?.find(
    (member) => member?.user_id !== authUser?.id
  )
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
        user_id: conversationUserChat?.user_id,
      })
    }
  }
  const handleBlockUser = async () => {
    if (!conversationUserChat) {
      return
    }
    mutateReportOrUnmatchGrade({
      user_id: conversationUserChat?.user_id,
      blocked: true,
      unmatched: true,
    })
  }

  return (
    <MessageHeaderContainer>
      <MessageHeaderWrapper>
        <TouchableOpacity
          hitSlop={HIT_SLOP}
          activeOpacity={0.95}
          style={styles.imageWrapper}
          onPress={handleBack}>
          <Image style={styles.messageHeaderIcon} source={BackIcon} />
          <RestyleText style={styles.messageHeaderTitle}>
            {conversationUserChat?.nickname}
          </RestyleText>
        </TouchableOpacity>
        <ImageWrapper
          onPress={() => {
            actionSheet?.current?.show()
          }}>
          <Entypo name="dots-three-horizontal" size={18} />
        </ImageWrapper>
      </MessageHeaderWrapper>
      <OtherOptionModal
        onAction={handleOtherAction}
        isVisible={isVisibleOtherModal}
        setOptionText={setOptionText}
        close={() => {
          resetActionSheet()
          setVisibleOtherOption(false)
        }}
        reason={optionText}
      />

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
          if (!isVisibleReasons && (index == 1 || index == 2)) {
            setReportType(index)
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
            case 3:
              // Block
              if (!isVisibleReasons) {
                Alert.alert(
                  'Are you sure?',
                  'Are you sure you want to block user?',
                  [
                    {
                      text: 'Cancel',
                      style: 'cancel',
                    },
                    {
                      text: 'OK',
                      onPress: () => {
                        // block handler
                        handleBlockUser()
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

const styles = StyleSheet.create({
  imageWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  messageHeaderIcon: {
    height: 18,
    width: 18,
  },
  messageHeaderTitle: {
    /* margin-left: ${scale(10)}px;
  margin-bottom: ${scale(3)}px;
  font-size: ${scale(24)}px; */
    marginLeft: 10,
    marginBottom: 3,
    fontFamily: typography.alata,
    fontSize: 24,
  },
})
