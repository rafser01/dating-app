import { TUser } from '../../fetchers/users.types'

export interface LikeCardProps {
  user: TUser
  disabled: boolean
  onPressed: () => void
}
