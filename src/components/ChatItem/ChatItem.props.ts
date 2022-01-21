import { TouchableOpacityProps } from 'react-native'
import { TConversationMember } from '../../fetchers/conversations.types'
import { TUserImage } from '../../fetchers/user_images.types'

export type ChatItemProps = TouchableOpacityProps & {
  user: TConversationMember
  onSelected: (user: TConversationMember, avatar: TUserImage | null) => void
}
