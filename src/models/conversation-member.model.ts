export type ConversationMember = {
  is_blocked_by_me: boolean
  is_blocking_me: boolean
  nickname: string
  user_id: string
  channel_url?: string
}
