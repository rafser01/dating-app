import { StackNavigationProp } from '@react-navigation/stack'
import { RouteProp } from '@react-navigation/native'
import { TUser } from '../fetchers/users.types'

export type HomeParamList = {
  DISCOVER_SCREEN: undefined
  ITS_A_MATCH_SCREEN: {
    channelUrl: string
    conversationUser: TUser
    from?: 'DISCOVER_SCREEN'
  }
  MESSAGES_NAVIGATOR: undefined
  ADD_EMAIL: {
    isProfileCompleted?: boolean
  }
  REFERRAL_SHARE_TO_FRIENDS: undefined
}

export type DiscoverScreenNavigationProp = StackNavigationProp<
  HomeParamList,
  'DISCOVER_SCREEN'
>
export type DiscoverScreenRouteList = RouteProp<
  HomeParamList,
  'DISCOVER_SCREEN'
>

export type AddEmailScreenNavigationProp = StackNavigationProp<
  HomeParamList,
  'ADD_EMAIL'
>
export type AddEmailScreenRouteList = RouteProp<HomeParamList, 'ADD_EMAIL'>
