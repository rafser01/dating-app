import { TUser } from '../../fetchers/users.types'

export type TLikesDecision = {
  type: 'image' | 'quote'
  id?: string
  friend: TUser
  remainingSuperLikes: number
  from: 'discover' | 'liked'
  cancel: () => void
  onRegularLike: (id: string, type: 'discover' | 'liked') => void
  setShowTab: (v: boolean) => void
}
