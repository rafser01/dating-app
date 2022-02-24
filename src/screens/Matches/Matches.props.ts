import { NativeStackNavigationProp } from 'react-native-screens/native-stack'
import { ParamListBase } from '@react-navigation/native'
import { Dispatch, SetStateAction } from 'react'

interface isNewMsg {
  lastMessageID: string,
  channel_url: string
}
export interface MatchesProps {
  navigation: NativeStackNavigationProp<ParamListBase>
  setLastUnreadMessages: Dispatch<SetStateAction<isNewMsg[]>>
}
