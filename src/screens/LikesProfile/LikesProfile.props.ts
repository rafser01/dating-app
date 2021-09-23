import { RouteProp } from '@react-navigation/native'
import { NativeStackNavigationProp } from 'react-native-screens/native-stack'
import { LikesParamList } from '../../navigation/Likes.navigator'

export interface LikesProfileProps {
  navigation: NativeStackNavigationProp<LikesParamList>
  route: RouteProp<LikesParamList, 'LIKES_PROFILE_SCREEN'>
}
