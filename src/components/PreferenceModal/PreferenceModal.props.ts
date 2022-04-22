import { TUser } from '../../fetchers/users.types'

export interface PreferenceModalProps {
  visible: boolean
  onRequestClose: () => void
  userRecommendation?: TUser | null
}
