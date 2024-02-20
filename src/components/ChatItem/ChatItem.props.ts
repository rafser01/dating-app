import { TConversation } from '../../fetchers/conversations.types'
import { TUser } from '../../fetchers/users.types'

export type ChatItemProps = {
  authUser: TUser
  conversation: TConversation
  onSelected: () => void
  unread_message_count: number
}
