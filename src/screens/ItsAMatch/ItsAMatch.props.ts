import { ParamListBase, RouteProp } from '@react-navigation/native'
import { NativeStackNavigationProp } from 'react-native-screens/native-stack'
import { HomeParamList } from '../../navigation/Home.navigator'
import { LikesParamList } from '../../navigation/Likes.navigator'
export interface ItsAMatchProps {
  navigation: NativeStackNavigationProp<ParamListBase>
  route: RouteProp<HomeParamList | LikesParamList, 'ITS_A_MATCH_SCREEN'>
}
