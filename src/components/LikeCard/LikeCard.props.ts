import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { TUser } from '../../fetchers/users.types'
import { ParamListBase } from '@react-navigation/native'

export interface LikeCardProps {
  user: TUser
  disabled: boolean
  onPressed: () => void
  subscription: boolean
  navigation: NativeStackNavigationProp<ParamListBase>
  showSubscriptionPopUp?: () => void
}
