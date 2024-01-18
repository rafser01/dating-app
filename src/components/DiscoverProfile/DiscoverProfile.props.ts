import { MutableRefObject, ReactElement } from 'react'
import { View } from 'react-native'
import { TUpsertGradeRequest } from '../../fetchers/grades.types'
import { RecommendedUser, TUserUpdateRequest } from '../../fetchers/users.types'

export interface DiscoverProfileProps {
  user: RecommendedUser
  onPressLike: (id: string, type: LikeType) => void
  hideUserTitle?: boolean
  isOutOfLikes: boolean
  hideLikeButton: boolean
  headerHeight: number
  showActionSheet: () => void
  discoveryHeaderRef?: MutableRefObject<View>
  setShowTab: (v: boolean) => void
  mutateUpsertGrade: (v: TUpsertGradeRequest) => void
  setLikesDecisionVisible: (v: boolean) => boolean
  sendLike: () => void
  from: 'discover' | 'likes'
  type: 'image' | 'quote'
  id: string
  remainingSuperLikes?: number
  hideHeartIcon?: boolean
  setScrollEnabled?: (v: boolean) => void
  setSendSuperLikeAnimation: (v: boolean) => void
  setAnimationStatus: (v: boolean) => void
  parenScrollViewRef: MutableRefObject<ReactElement>
  isScrolling: boolean
  isMatchDecision?: boolean
  updateScrollYPosition?: () => void
  onAnimateStart?: () => void
  onAnimateStop?: () => void
  getUpdateData?: () => { isScrolling: boolean }
  show: () => void
  mutateUpdateUserProfile?: (v: TUserUpdateRequest) => void
  totalImage: number | undefined
  advanceToNextRecommendation?: (type: 'match' | 'like' | 'dislike') => void
  hasCommentedElement?: boolean
  isSubscribe?: boolean
  rootOpacityChange?: (value: number, duration: number) => void
  animateNextProfile?: (value: number, duration: number) => void
  controlHeaderVisibility?: (value: number, duration: number) => void
  nextRecommendation?: () => void
}
export type LikeType = 'image' | 'quote'
