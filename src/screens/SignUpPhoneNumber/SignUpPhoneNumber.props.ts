import { RouteProp } from '@react-navigation/native'
import { NativeStackNavigationProp } from 'react-native-screens/native-stack'
import { AuthParamList } from '../../navigation/Auth.navigator'

export interface SignUpPhoneNumberProps {
  navigation: NativeStackNavigationProp<AuthParamList>
  route: RouteProp<AuthParamList, 'SIGN_UP_PHONE_NUMBER_SCREEN'>
}
