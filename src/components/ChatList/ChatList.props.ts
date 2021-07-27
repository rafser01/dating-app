import { Chat } from '../../models/chat.model'

export type ChatListProps = {
  chats: Chat[]
  onChatPress: (chat: Chat) => void
}
