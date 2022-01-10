import { UserImage } from '../../models'
import { UserQuote } from '../../models/user-quote.model'
import { User } from '../../models/user.model'

export type UserUpdateRequest = Omit<
  User,
  'id' | 'mobile_number' | 'verified' | 'profile_completed'
>

export type UserProfileResponse = User & {
  images: UserImage[]
  quotes: UserQuote[]
}

export type UserProfileCompletedResponse = {
  profile_completed: boolean
}
