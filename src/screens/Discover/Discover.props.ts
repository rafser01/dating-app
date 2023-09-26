import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { ParamListBase } from '@react-navigation/native'
import { Dispatch, SetStateAction } from 'react'

export interface DiscoverProps {
  navigation: NativeStackNavigationProp<ParamListBase>
  setShowTab: Dispatch<SetStateAction<boolean>>
}

export type TTasks = TTaskItem[]

export type TTaskItem = {
  status: 'pending' | 'done'
  type:
    | 'RATING_PUP_UP'
    | 'UPGRADE_PUP_UP'
    | 'TUTORIAL_POP_UP'
    | 'referral_premium1_expired'
    | 'premium1'
    | 'regular'
    | 'premium1_failed'
  payload: {
    sequence?: number
  }
}
