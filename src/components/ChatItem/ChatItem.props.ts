import { Dispatch, SetStateAction } from 'react'
import { TouchableOpacityProps } from 'react-native'
import { TConversationMember } from '../../fetchers/conversations.types'
import { TUser } from '../../fetchers/users.types'

export type ChatItemProps = TouchableOpacityProps & {
  user: TConversationMember
  onSelected: (conversationUser: TUser, channelUrl: string | undefined) => void
  setLastUnreadMessages: Dispatch<SetStateAction<string[]>>
}
