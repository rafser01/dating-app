import React, { useRef, useState } from 'react'
import ActionSheet from '@alessiocancian/react-native-actionsheet'
import { useSelector } from 'react-redux'
import {
  TReportOrUnmatchUserRequest,
  TReportReasons,
} from '../../fetchers/grades.types'
import { TUser } from '../../fetchers/users.types'
import { translate } from '../../i18n'
import { RootState } from '../../store'
import { captureException } from '../../utils/sentry'
import { OtherOptionModal } from '../../navigation/components/MessageHeader/components/OtherOptionModal'
import { useQuery } from 'react-query'
import { getReportReasons } from '../../fetchers/grades'

type Props = {
  recommendedUser: TUser
 
  mutateReportOrUnmatchGrade: (body: TReportOrUnmatchUserRequest) => void
  actionSheet: typeof useRef
  closeModal?: () => void
  options?: string[]
  actionTitle?: string
}

export const ActionSheetInDiscover: React.FC<Props> = ({
  recommendedUser,

  mutateReportOrUnmatchGrade,
  actionSheet,
  closeModal,
  options,
  actionTitle,
}) => {
  const optionArray = ['Report', 'Block', 'Cancel']
  const [actionSheetsData, setActionSheetsData] = useState(
    options ? options : optionArray
  )
  const [isVisibleReasons, setVisibleReasons] = useState<boolean>(false)
  const [isBlocking, setIsBlocking] = useState<boolean>(false)
  const [isOptionModalVisible, setOptionModalVisible] = useState<boolean>(false)
  const [otherReason, setOtherReason] = useState<string>('')
  const { user } = useSelector((state: RootState) => state.auth)
  const { data: reportReasonData } = useQuery<TReportReasons>({
    queryKey: [`ReportReasons`],
    queryFn: () => getReportReasons(),
  })
  const showReasons = async () => {
    if (!recommendedUser) {
      return
    }
    if (user && recommendedUser && reportReasonData?.data) {
      setVisibleReasons(true)
      setActionSheetsData([
        ...(reportReasonData?.data?.map((i) => i.text) || []),
        'Cancel',
      ])
      setTimeout(() => {
        actionSheet?.current?.show()
      }, 200)
    }
  }
  const showBlockConfirmation = () => {
    setIsBlocking(true)
    setActionSheetsData(['Confirm', 'Cancel'])
    setTimeout(() => {
      actionSheet?.current?.show()
    }, 200)
  }
  const handleReportActions = (index: number) => {
    const report = reportReasonData?.data[index]
    if (!report)
      return captureException(new Error('Report index out of bound'), '', '')
    if (!recommendedUser)
      return captureException(new Error('Recommended user not found'), '', '')
    if (report?.text == 'Other') {
      setOptionModalVisible(true)
      return
    }
    if (!mutateReportOrUnmatchGrade) {
      return captureException(
        new Error('mutateReportOrUnmatchGrade is undefined'),
        '',
        ''
      )
    }
    mutateReportOrUnmatchGrade({
      reported: true,
      user_id: recommendedUser?.id,
      report_reason_id: report?.id,
    })
    resetActionSheet()
    closeModal && closeModal()
  }
  const resetActionSheet = () => {
    setIsBlocking(false)
    setVisibleReasons(false)
    setActionSheetsData(options ? options : optionArray)
    setOtherReason('')
  }
  const handleBlockAction = () => {
    if (!recommendedUser) {
      return captureException(new Error('Recommended user not found'), '', '')
    }
    if (!mutateReportOrUnmatchGrade) {
      return captureException(
        new Error('mutateReportOrUnmatchGrade is undefined'),
        '',
        ''
      )
    }
    mutateReportOrUnmatchGrade({
      user_id: recommendedUser?.id,
      blocked: true,
      unmatched: true,
    })
    resetActionSheet()
    closeModal && closeModal()
  }
  const getTitle = () => {
    if (actionTitle && isBlocking) {
      return translate('discover.wouldLikeToReportAndBlock')
    }
    return actionTitle
      ? actionTitle
      : isBlocking
      ? translate('discover.wouldLikeToBlock')
      : translate('discover.wouldLikeToReport')
  }
  const handleOtherAction = () => {
    const report = reportReasonData?.data.filter((item) =>
      item.text.includes('Other')
    )[0]
    if (!report) {
      return captureException(new Error('report id required'), '', '')
    }
    const payload: TReportOrUnmatchUserRequest = {
      reported: true,
      user_id: recommendedUser?.id,
      report_reason_id: report?.id,
      report_text: otherReason,
      unmatched: true,
    }
    mutateReportOrUnmatchGrade(payload)
    resetActionSheet()
    setOptionModalVisible(false)
  }
  return (
    <>
      <OtherOptionModal
        onAction={handleOtherAction}
        isVisible={isOptionModalVisible}
        setOptionText={setOtherReason}
        close={() => {
          resetActionSheet()
          setOptionModalVisible(false)
        }}
        reason={otherReason}
      />
      <ActionSheet
        ref={actionSheet}
        title={getTitle()}
        options={actionSheetsData}
        cancelButtonIndex={actionSheetsData.length - 1}
        destructiveButtonIndex={actionSheetsData.length - 1}
        onPress={(index) => {
          if (isBlocking == false && index == 1 && !isVisibleReasons) {
            showBlockConfirmation()
            return
          }

          if (isBlocking == true && index == 0) {
            handleBlockAction()
            return
          }
          if (index == actionSheetsData.length - 1) {
            return resetActionSheet()
          }
          if (isVisibleReasons) {
            handleReportActions(index)
            return
          }
          if (index === 0) {
            showReasons()
          }
        }}
      />
    </>
  )
}
