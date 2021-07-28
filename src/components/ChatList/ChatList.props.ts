import { ConversationMember } from "../../models/conversation-member.model";



export type ChatListProps = {
  users: ConversationMember[]
  onChatPress: (user: ConversationMember) => void
}
