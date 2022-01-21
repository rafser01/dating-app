import { NativeStackNavigationProp } from 'react-native-screens/native-stack'
import { ParamListBase } from '@react-navigation/native'

export interface ProfileProps {
  navigation: NativeStackNavigationProp<ParamListBase>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  route: any
}
