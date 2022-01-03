export type UserPremium = {
    user_id: string
    is_premium: boolean
    premium_type: string
    premium_created_on: Date
    premium_expires_on: Date
    unlimited_likes: boolean
  }
  
  export type UserPremiumResponse = {
    id: string
    user_id: string
    is_premium: boolean
    premium_type: string
    premium_created_on: Date
    premium_expires_on: Date
    unlimited_likes: boolean
  }