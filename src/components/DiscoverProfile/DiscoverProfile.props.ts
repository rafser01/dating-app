import { MutableRefObject, ReactElement } from 'react'
import { View } from 'react-native'
import { TUpsertGradeRequest } from '../../fetchers/grades.types'
import { RecommendedUser, TUserUpdateRequest } from '../../fetchers/users.types'

export interface DiscoverProfileProps {
  user: RecommendedUser
  onPressLike: (id: string, type: LikeType) => void
   
  isOutOfLikes: boolean
  hideLikeButton: boolean
 
  showActionSheet: () => void
 
  setShowTab: (v: boolean) => void
  mutateUpsertGrade: (v: TUpsertGradeRequest) => void
 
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
 
  isMatchDecision?: boolean
 
  
 
  mutateUpdateUserProfile?: (v: TUserUpdateRequest) => void
 
 
  hasCommentedElement?: boolean
  isSubscribe?: boolean
 
  
  controlHeaderVisibility?: (value: number, duration: number) => void
  nextRecommendation?: () => void
  setLoading: (v: boolean) => void
  isEmpty: boolean
  renderComponent: () => ReactElement
  // showTutorialModal: boolean
}
export type LikeType = 'image' | 'quote'
