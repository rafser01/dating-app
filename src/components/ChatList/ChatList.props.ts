
import { ConversationMember } from '../../models/conversation.model'

export type ChatListProps = {
  users: ConversationMember[]
  onChatPress: (user: ConversationMember) => void
}
