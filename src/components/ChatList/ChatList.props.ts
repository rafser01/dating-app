
import { TouchableOpacityProps } from 'react-native'
import { Message } from '../../models/message.model'



export type ChatListProps = TouchableOpacityProps  & {
    chats: Message[]
    onSelected: () => void
}