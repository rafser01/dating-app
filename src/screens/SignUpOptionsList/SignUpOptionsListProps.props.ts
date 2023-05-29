import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { AuthParamList } from '../../navigation/Auth.navigator'

export interface SignUpOptionsListProps {
  navigation: NativeStackNavigationProp<AuthParamList>
}

export enum SignUpOptionsListVersion {
  HIGHEST_EDUCATION_LEVEL,
  MASS_ATTENDANCE,
  CHURCH_TEACHINGS,
  DATING_INTENTIONS,
}
