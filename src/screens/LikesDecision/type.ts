import { RecommendedUser, TUser } from '../../fetchers/users.types'

export type Props = {
  friend: RecommendedUser | TUser
  id?: string
  source?: 'discover' | 'like'
  isAnimate?: boolean
}
