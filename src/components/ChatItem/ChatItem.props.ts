import { TouchableOpacityProps } from 'react-native'
import { Chat } from '../../models/message.model'

export type ChatItemProps = TouchableOpacityProps & {
  chat: Chat
}
