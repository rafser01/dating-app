import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { AuthParamList } from '../../navigation/Auth.navigator'

export enum SignUpWelcomeVersion {
  WELCOME,
  ADDING_BASIC_INFO,
  PROFILES_WITH_PERSONALITY,
  START_SENDING_LIKES,
}

export interface SignUpWelcomeScreenProps {
  navigation: NativeStackNavigationProp<AuthParamList>
}
