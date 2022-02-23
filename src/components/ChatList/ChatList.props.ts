import { Dispatch, SetStateAction } from 'react'
import { TConversationMember } from '../../fetchers/conversations.types'
import { TUser } from '../../fetchers/users.types'

export type ChatListProps = {
  users: TConversationMember[]
  onChatPress: (conversationUser: TUser, channelUrl: string | undefined) => void
  setLastUnreadMessages: Dispatch<SetStateAction<string[]>>
}
