import { TConversationMember } from '../../fetchers/conversations.types'
import { TUserImage } from '../../fetchers/user_images.types'

export type ChatListProps = {
  users: TConversationMember[]
  onChatPress: (user: TConversationMember, avatar: TUserImage | null) => void
}
