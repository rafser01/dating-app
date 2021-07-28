import { TouchableOpacityProps } from 'react-native'
import { ConversationMember } from '../../models/conversation.model'

export type ChatItemProps = TouchableOpacityProps & {
  user: ConversationMember
  onSelected: (user: ConversationMember) => void
}
