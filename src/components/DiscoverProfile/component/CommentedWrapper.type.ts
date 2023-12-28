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
  }

export type RecommendedUser = TUser & {
    interested: boolean
    comment: string | null
    liked_image_id: string | null
    liked_quote_id: string | null
    super_like: boolean
}

export interface User {
  id: string;
  created_at: string;
  mobile_number: string;
  first_name: string;
  avatar_url: string;
  gender: "MALE" | "FEMALE" | "OTHER";
  gender_visible: boolean;
  about: string | null;
  location: string;
  height: number;
  occupation: string | null;
  occupation_visible: boolean;
  job_title: string | null;
  job_title_visible: boolean;
  school: string | null;
  school_visible: boolean;
  education: string | null;
  education_level: string | null;
  go_to_mass: string | null;
  go_to_mass_visible: boolean;
  church_teaching_visible: boolean;
  church_teaching_gods_one_church: boolean;
  church_teaching_christ_in_eucharist: boolean;
  church_teaching_sex_within_marriage: boolean;
  church_teaching_life_is_sacred: boolean;
  church_teaching_respect_workers: boolean;
  church_teaching_none: boolean;
  dating_intentions: string | null;
  dating_intentions_visible: boolean;
  company: string | null;
  email_verified: boolean;
  paused: boolean;
  images: Array<{
    id: string;
    content_type: string;
    order_index: number;
    visible: boolean;
    deleted: boolean;
    url: string;
    s3_url: string;
    cloudinary_url: string;
  }>;
  age: number;
  quotes: Array<{
    id: string;
    quote: string;
    order_index: number;
    prompt: {
      id: string;
      text: string;
      category: string;
      preview: string;
    };
  }>;
  super_like: boolean;
  comment: string | null;
  interested: boolean;
  liked_image_id: string | null;
  liked_quote_id: string | null;
  recommendation_reason: string;
}