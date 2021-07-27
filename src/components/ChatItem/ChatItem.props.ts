import { TouchableOpacityProps } from 'react-native'
import { Chat } from '../../models/chat.model'

export type ChatItemProps = TouchableOpacityProps & {
  chat: Chat
  onSelected: (chat: Chat) => void
}
