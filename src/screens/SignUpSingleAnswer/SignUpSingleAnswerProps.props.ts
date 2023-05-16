import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { AuthParamList } from '../../navigation/Auth.navigator'

export interface SignUpSingleAnswerProps {
  navigation: NativeStackNavigationProp<AuthParamList>
}

export enum SignUpSingleAnswerVersion {
  WORK,
  JOB_TITLE,
  SCHOOL,
}
