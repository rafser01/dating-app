import { ConversationMember } from '../../models/conversation-member.model'

export type ChatListProps = {
  users: ConversationMember[]
  onChatPress: (user: ConversationMember, avatar: string | false | null) => void
}
