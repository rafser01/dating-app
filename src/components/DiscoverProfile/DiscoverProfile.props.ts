import {  MutableRefObject,  } from 'react'
import { View } from 'react-native'
import { TUser } from '../../fetchers/users.types'

export interface DiscoverProfileProps {
  user: TUser
  onPressLike: (id: string, type: LikeType) => void
  hideUserTitle?: boolean
  isOutOfLikes: boolean
  hideLikeButton: boolean
  headerHeight: number
  showActionSheet: () => void
  discoveryHeaderRef: MutableRefObject<View>
  setShowTab: (v: boolean) => void
}
export type LikeType = 'image' | 'quote'
