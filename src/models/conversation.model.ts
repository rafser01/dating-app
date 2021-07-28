import { Message } from './message.model'

export type ConversationMember = {
  is_blocked_by_me: boolean
  is_blocking_me: boolean
  nickname: string
  user_id: string
  channel_url?: string
}

export type Conversation = {
  channel_url: string,
  last_message: Message
  members: ConversationMember[]
  unread_mention_count: number
  unread_message_count: number
}
