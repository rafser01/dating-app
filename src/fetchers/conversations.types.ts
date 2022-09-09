import { TUserImage } from './user_images.types'

export type TMessage = {
  message: string
  message_id: string
  silent: boolean
  user: {
    user_id: string
    nickname: string
  }
}

export type TConversationMember = {
  avatar: TUserImage
  is_blocked_by_me: boolean
  is_blocking_me: boolean
  nickname: string
  user_id: string
  channel_url?: string
}

export type TConversation = {
  channel_url: string
  last_message: TMessage
  members: TConversationMember[]
  unread_mention_count: number
  unread_message_count: number
  sb_app_id: string
  sb_user_access_token: string
  channel: object
}

export type TConversationResponse = {
  data: TConversation[]
  sb_app_id: string
  sb_user_access_token: string
  limit: number
  offset: number
  total_count: number
}
