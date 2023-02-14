import {
  TReportOrUnmatchUserRequest,
  TReportReasons,
  TUpsertGradeRequest,
} from '../../fetchers/grades.types'
import { RecommendedUser } from '../../fetchers/users.types'

export type TLikesDecision = {
  type: 'image' | 'quote'
  id: string
  friend: RecommendedUser
  remainingSuperLikes?: number
  from: 'discover' | 'likes'
  cancel: () => void
  sendLike: () => void
  setShowTab: (v: boolean) => void
  mutateUpsertGrade: (v: TUpsertGradeRequest) => void
  mutateReportOrUnmatchGrade: (body: TReportOrUnmatchUserRequest) => void
  reportReasonData: TReportReasons
  shouldAnimate?: boolean
  setSendLikeAnimation: (value: boolean) => void
}
