import { TouchableOpacityProps } from 'react-native'
import { User } from '../../models'
import { Chat } from '../../models/chat.model'

export type ChatItemProps = TouchableOpacityProps & {
  user: User
  onSelected: (user: User) => void
}
