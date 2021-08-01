import { Conversation } from '../../models/conversation.model'

export type ConversationResponse = {
  data: Conversation[]
  sb_app_id: string
  sb_user_access_token: string
}
