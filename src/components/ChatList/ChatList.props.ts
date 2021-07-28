import { User } from '../../models'

export type ChatListProps = {
  users: User[]
  onChatPress: (user: User) => void
}
