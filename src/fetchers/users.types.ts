import { TUserImage } from './user_images.types'
import { TUserQuote } from './user_quotes.types'

export type TMatchOption = 'FRIENDS' | 'DATE'

export type TUser = {
  id: string
  mobile_number: string
  email?: null | string
  verified: boolean
  pending_signup_step?:
    | 'SIGN_IN_SCREEN'
    | 'SIGN_UP_PHONE_NUMBER_SCREEN'
    | 'SIGN_UP_OTP_SCREEN'
    | 'SIGN_UP_EMAIL_SCREEN'
    | 'SIGN_UP_LOCATION_SCREEN'
    | 'SIGN_UP_NOTIFICATION_SCREEN'
    | 'SIGN_UP_WAITLIST_SCREEN'
    | 'SIGN_UP_NAME_SCREEN'
    | 'SIGN_UP_BIRTHDAY_SCREEN'
    | 'SIGN_UP_GENDER_SCREEN'
    | 'SIGN_UP_GO_TO_MASS_SCREEN'
    | 'SIGN_UP_MODE_SCREEN'
    | 'SIGN_UP_PHOTOS_SCREEN'
    | 'SIGN_UP_PROFILE_ANSWERS_SCREEN'
    | 'SIGN_UP_WELCOME_SCREEN'
  age?: null | number
  profile_completed: boolean
  birth_date?: null | string | Date
  cannabis?: null | string | string
  company?: null | string | string
  about?: null | string
  education?: null | string
  created_at?: Date | string
  drinker?: null | string
  drugs?: null | string
  education_level?: null | string
  ethnicity?: null | string
  existing_kids?: null | string
  first_name?: null | string
  frequent_workout?: null | string
  gender?: null | string
  height?: null | string
  hometown?: null | string
  last_name?: null | string
  latitude?: null | string
  location?: null | string
  longitude?: null | string
  match_mode?: null | TMatchOption
  occupation?: null | string
  politics?: null | string
  religion?: null | string
  smoker?: null | string
  want_family?: null | string
  push_enabled?: null | boolean
  premium?: null | boolean
  tutorial_watched?: null | boolean
  go_to_mass?: null | string
  is_fake_user?: null | boolean
  is_enabled_region?: null | boolean
  avatar_url?: null | string
}

export type TUserUpdateRequest = Omit<
  TUser,
  'id' | 'mobile_number' | 'verified' | 'profile_completed'
>

export type TUserProfileResponse = TUser & {
  images: TUserImage[]
  quotes: TUserQuote[]
}

export type TUserProfileCompletedResponse = {
  profile_completed: boolean
}

export type TUserPreference = {
  max_age?: number
  max_distance?: number
  min_age?: number
  cannabis?: null | string | string
  drinker?: null | string
  drugs?: null | string
  existing_kids?: null | string
  interested_in_gender?: string
  want_family?: null | string
}
