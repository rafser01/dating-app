import { TouchableOpacityProps } from 'react-native'
import { ConversationMember } from '../../models/conversation-member.model'

export type ChatItemProps = TouchableOpacityProps & {
  user: ConversationMember
  onSelected: (user: ConversationMember) => void
}
