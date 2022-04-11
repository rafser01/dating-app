import { RouteProp } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { AuthParamList } from '../../navigation/Auth.navigator'

export interface SignUpPhoneNumberProps {
  navigation: NativeStackNavigationProp<AuthParamList>
  route: RouteProp<AuthParamList, 'SIGN_UP_PHONE_NUMBER_SCREEN'>
}
