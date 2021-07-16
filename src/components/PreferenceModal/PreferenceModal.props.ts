import { UserPreference } from '../../api/user'
export interface PreferenceModalProps {
  visible: boolean
  onHandleModal: () => void
  userPreference?: UserPreference
}
