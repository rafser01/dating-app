import { TUser } from '../../fetchers/users.types'

export interface DiscoverProfileProps {
  user: TUser
  onPressLike: (id: string, type: LikeType) => void
  hideUserTitle?: boolean
  isOutOfLikes: boolean
  hideLikeButton: boolean
}
export type LikeType = 'image' | 'quote'
