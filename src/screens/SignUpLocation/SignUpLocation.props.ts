import { RouteProp } from '@react-navigation/core'
import { NativeStackNavigationProp } from 'react-native-screens/native-stack'
import { AuthParamList } from '../../navigation/Auth.navigator'
import { UserParamList } from '../../navigation/User.navigator'

export interface SignUpLocationProps {
  navigation: NativeStackNavigationProp<AuthParamList>
  route: RouteProp<AuthParamList | UserParamList, 'SIGN_UP_LOCATION_SCREEN'>
}
