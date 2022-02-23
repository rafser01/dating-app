import { NativeStackNavigationProp } from 'react-native-screens/native-stack'
import { ParamListBase } from '@react-navigation/native'
import { Dispatch, SetStateAction } from 'react'

export interface MatchesProps {
  navigation: NativeStackNavigationProp<ParamListBase>
  setLastUnreadMessages: Dispatch<SetStateAction<string[]>>
}
