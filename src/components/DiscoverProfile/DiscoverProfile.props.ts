import { TUser } from '../../fetchers/users.types'

export interface DiscoverProfileProps {
  user: TUser
  onPressLike?: () => void
  hideUserTitle?: boolean
  isOutOfLikes: boolean
}
