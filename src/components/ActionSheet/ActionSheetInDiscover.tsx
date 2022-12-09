import React, { useRef, useState } from 'react'
import ActionSheet from 'react-native-actionsheet'
import { useSelector } from 'react-redux'
import {
  TReportOrUnmatchUserRequest,
  TReportReasons,
} from '../../fetchers/grades.types'
import { TUser } from '../../fetchers/users.types'
import { translate } from '../../i18n'
import { RootState } from '../../store'
import { captureException } from '../../utils/sentry'

type Props = {
  recommendedUser: TUser
  reportReasonData: TReportReasons
  mutateReportOrUnmatchGrade: (body: TReportOrUnmatchUserRequest) => void
  actionSheet: typeof useRef
  closeModal?: () => void
}

export const ActionSheetInDiscover: React.FC<Props> = ({
  recommendedUser,
  reportReasonData,
  mutateReportOrUnmatchGrade,
  actionSheet,
  closeModal,
}) => {
  const optionArray = ['Report', 'Block', 'Cancel']
  const [actionSheetsData, setActionSheetsData] = useState(optionArray)
  const [isVisibleReasons, setVisibleReasons] = useState<boolean>(false)
  const [isBlocking, setIsBlocking] = useState<boolean>(false)
  const { user } = useSelector((state: RootState) => state.auth)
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
        actionSheet.current.show()
      }, 200)
    }
  }
  const showBlockConfirmation = () => {
    setIsBlocking(true)
    setActionSheetsData(['Confirm', 'Cancel'])
    setTimeout(() => {
      actionSheet.current.show()
    }, 200)
  }
  const handleReportActions = (index: number) => {
    const report = reportReasonData?.data[index]
    if (!report)
      return captureException(new Error('Report index out of bound'), '', '')
    if (!recommendedUser)
      return captureException(new Error('Recommended user not found'), '', '')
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
    setActionSheetsData(optionArray)
  }
  const handleBlockAction = () => {
    if (!recommendedUser) {
      return captureException(new Error('Recommended user not found'), '', '')
    }

    mutateReportOrUnmatchGrade({
      user_id: recommendedUser?.id,
      blocked: true,
      unmatched: true,
    })
    resetActionSheet()
    closeModal && closeModal()
  }
  return (
    <ActionSheet
      ref={actionSheet}
      title={
        isBlocking
          ? translate('discover.wouldLikeToBlock')
          : translate('discover.wouldLikeToReport')
      }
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
  )
}
