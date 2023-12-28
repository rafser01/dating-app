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
  recommendedUser: UserProfile,
  interested: boolean
}
export type LikeType = 'image' | 'quote'

export type UserProfile = {
  id: string;
  created_at: string;
  mobile_number: string;
  first_name: string;
  avatar_url: string;
  gender: string;
  gender_visible: boolean;
  about: string | null;
  location: string;
  height: number;
  occupation: string | null;
  occupation_visible: boolean;
  job_title: string | null;
  job_title_visible: boolean;
  school: string | null;
  school_visible: boolean;
  education: string | null;
  education_level: string | null;
  go_to_mass: string | null;
  go_to_mass_visible: boolean;
  church_teaching_visible: boolean;
  church_teaching_gods_one_church: boolean;
  church_teaching_christ_in_eucharist: boolean;
  church_teaching_sex_within_marriage: boolean;
  church_teaching_life_is_sacred: boolean;
  church_teaching_respect_workers: boolean;
  church_teaching_none: boolean;
  dating_intentions: string | null;
  dating_intentions_visible: boolean;
  company: string | null;
  email_verified: boolean;
  paused: boolean;
  images: {
    id: string;
    content_type: string;
    order_index: number;
    visible: boolean;
    deleted: boolean;
    url: string;
    s3_url: string;
    cloudinary_url: string;
  }[];
  age: number;
  quotes: {
    id: string;
    quote: string;
    order_index: number;
    prompt: {
      id: string;
      text: string;
      category: string;
      preview: string;
    };
  }[];
  super_like: boolean;
  comment: string | null;
  interested: boolean;
  liked_image_id: string;
  liked_quote_id: string | null;
  recommendation_reason: string;
};
