import { Chat } from '../../models/message.model'

export type FlatListProps = {
  chats?: Chat[]
  onSelected: () => void
}
