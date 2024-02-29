import { DATING_INTENTIONS } from '../constants/SettingsConstant'
import { TUserImage } from './user_images.types'
import { TUserQuote } from './user_quotes.types'

export type TMatchOption = 'FRIENDS' | 'DATE'

export type TUser = {
  id: string
  mobile_number: string
  email?: null | string
  first_name?: null | string
  last_name?: null | string
  avatar_url?: null | string
  images_urls?: null | string[]
  // personal
  age?: null | number
  birth_date?: null | string | Date
  hometown?: null | string
  about?: null | string
  gender?: null | string
  // location
  latitude?: null | string
  location?: null | string
  longitude?: null | string
  // profile
  match_mode?: null | TMatchOption
  subscription_id?: null | number | string
  cannabis?: null | string | string
  company?: null | string | string
  education?: null | string
  drinker?: null | string
  drugs?: null | string
  education_level?: null | string
  ethnicity?: null | string
  existing_kids?: null | string
  frequent_workout?: null | string
  height?: null | number
  occupation?: null | string
  politics?: null | string
  religion?: null | string
  smoker?: null | string
  want_family?: null | string
  // sign up
  verified: boolean
  pending_signup_step?: PENDING_STEP

  //account
  deleted?: null | boolean
  profile_completed: boolean
  //preferences
  auto_expand_preference?: null | boolean
  // notifications
  email_enabled_new_messages?: null | boolean
  email_enabled_new_matches?: null | boolean
  email_enabled_new_likes?: null | boolean
  email_enabled_likes_refresh?: null | boolean
  push_enabled_new_messages?: null | boolean
  push_enabled_new_matches?: null | boolean
  push_enabled_new_likes?: null | boolean
  push_enabled_likes_refresh?: null | boolean

  // price plan
  premium?: null | boolean
  // tutorials
  tutorial_watched?: boolean
  likes_tutorial_watched?: boolean
  // whitelist
  go_to_mass?: null | string
  is_enabled_region?: null | boolean
  //meta
  is_fake_user?: null | boolean
  created_at?: Date | string
  preferences?: TUserPreference
  apple_purchase_receipt?: AppleReceipt
  subscription?: UserSubscription
  images?: TUserImage[]
  metro?: Metro | null
  has_seen_survey?: boolean
  referral_link?: string
  has_seen_rating_prompt_initial?: boolean
  has_seen_rating_prompt_2_weeks?: boolean
  has_seen_rating_prompt_4_weeks?: boolean
  has_responded_rating_prompt?: boolean
  occupation_visible?:
    | boolean
    | 'Visible'
    | 'Always Hidden'
    | 'Hidden'
    | undefined
  job_title?: string
  job_title_visible?:
    | boolean
    | 'Visible'
    | 'Always Hidden'
    | 'Hidden'
    | undefined
  school?: string
  school_visible?: boolean | 'Visible' | 'Always Hidden' | 'Hidden' | undefined
  go_to_mass_visible?: boolean
  church_teaching_visible?: boolean
  church_teaching_gods_one_church?: boolean
  church_teaching_christ_in_eucharist?: boolean
  church_teaching_sex_within_marriage?: boolean
  church_teaching_life_is_sacred?: boolean
  church_teaching_respect_workers?: boolean
  church_teaching_none?: boolean
  dating_intentions?: typeof DATING_INTENTIONS[number]
  dating_intentions_visible?: boolean
  delete_reasons?: string[]
  has_seen_referral_premium1_expired?: boolean
  referral_link_10_super_likes?: string
  referral_link_premium1?: string
  email_enabled_marketing?: boolean
  matches_tutorial_watched?: boolean
  paused?: boolean
  heard_about_us?:
    | 'word_of_mouth'
    | 'advertisement'
    | 'search_result'
    | 'organization'
    | 'gather_contacted'
    | 'other'
}
export type PENDING_STEP =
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
  | 'SIGN_UP_PHOTOS_SCREEN'
  | 'SIGN_UP_PROFILE_ANSWERS_SCREEN'
  | 'SIGN_UP_WELCOME_SCREEN'
  | 'SIGN_UP_HEIGHT_SCREEN'
  | 'SIGN_UP_SINGLE_ANSWER'
  | 'SIGN_UP_HIGHEST_EDUCATION_SCREEN'
  | 'SIGN_UP_MASS_SCREEN'
  | 'SIGN_UP_CHURCH_TEACHINGS_SCREEN'
  | 'SIGN_UP_DATING_INTENTIONS_SCREEN'
  | 'SIGN_UP_NEW_WELCOME_SCREEN'
  | 'SIGN_UP_OPTIONS_LIST_SCREEN_MASS'
  | 'SIGN_UP_OPTIONS_LIST_SCREEN_DATING_INTENTION'
  | 'SIGN_UP_OPTIONS_LIST_SCREEN_CHURCH_TEACHING'
  | 'SIGN_UP_OPTIONS_LIST_SCREEN'
  | 'SIGN_UP_SUBSCRIPTION_PROMPT'
export type RecommendedUser = TUser & {
  interested: boolean // for recommendations api
  comment: string | null
  liked_image_id: string | null
  liked_quote_id: string | null
  super_like: boolean
  quotes: TUserQuote[]
}

export interface Metro {
  name: string
  state: string
  latitude: number
  longitude: number
}
export interface AppleReceipt {
  productId?: string
  transactionDate?: string
  transactionId?: string
  transactionReceipt?: string
}
export interface UserSubscription {
  is_subscribed: boolean
  product_id: string
  expiration_date: Date
  duration: number
  platform: 'ios' | 'android'
  price: number
  from_award: boolean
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
  referral_premium1?: string | null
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
  see_people_two_years_side?: boolean
  see_people_slightly_further_away?: boolean
}

export type TUserUpsertPushTokenRequest = {
  expo_push_token: string
  fcm_push_token: string
}

export type TPushNotificationNewMessageRequest = {
  user_id: string
}

export type TCounters = {
  number_matches: number
  number_likes: number
}

export type TUserHistoryRequest = {
  event: T_EVENT_NAME
  platform: 'ios' | 'android'
  country?: string
  channel?: string
}
export type TUserHistoryResponse = {
  id: string
  event: string
}

export type T_EVENT_NAME =
  | 'profile_shown'
  | 'account_deleted'
  | 'profile_completed'
  | 'referral_link_shared'

export type TUserCheckScreens = string[]
