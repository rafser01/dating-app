import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { ParamListBase } from '@react-navigation/native'
import { Dispatch, SetStateAction } from 'react'

export interface DiscoverProps {
  navigation: NativeStackNavigationProp<ParamListBase>
  setShowTab: Dispatch<SetStateAction<boolean>>
}
