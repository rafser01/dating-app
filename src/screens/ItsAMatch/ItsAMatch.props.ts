import { RouteProp } from '@react-navigation/native'
import { NativeStackNavigationProp } from 'react-native-screens/native-stack'
import { HomeParamList } from '../../navigation/Home.navigator'
export interface ItsAMatchProps {
  navigation: NativeStackNavigationProp<HomeParamList>
  route: RouteProp<HomeParamList, 'ITS_A_MATCH_SCREEN'>
}
