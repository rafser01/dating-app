import { TouchableOpacityProps } from 'react-native'
import { Chat } from '../../models/message.model'

export type ChatListProps = TouchableOpacityProps & {
  chats: Chat[]
  onSelected: () => void
}
