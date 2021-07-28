import { ConversationMember } from './conversation-member.model'
import { Message } from './message.model'

export type Conversation = {
  channel_url: string,
  last_message: Message
  members: ConversationMember[]
  unread_mention_count: number
  unread_message_count: number
}
