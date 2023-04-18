import { ParamListBase } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
export interface ItsAMatchProps {
  navigation: NativeStackNavigationProp<ParamListBase>
  isVisible: boolean
  setVisibility: (value: boolean) => void
  from?: string
  setRecommendations?: () => void
}
