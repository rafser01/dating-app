import { TConversation } from '../../fetchers/conversations.types'
import { TUser } from '../../fetchers/users.types'

export type ChatListProps = {
  authUser: TUser
  conversations: TConversation[]
  onChatPress: (conversation: TConversation) => void
}
