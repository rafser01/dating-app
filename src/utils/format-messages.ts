import { IMessage } from 'react-native-gifted-chat'
import SendBird from 'sendbird'

function formatMessages(
  messages: (
    | SendBird.UserMessage
    | SendBird.FileMessage
    | SendBird.AdminMessage
  )[]
): IMessage[] {
  if (messages && messages.length > 0) {
    const userMessages = messages as SendBird.UserMessage[]
    const formattedMsgs: IMessage[] = userMessages.map((chat) => ({
      _id: chat.messageId,
      text: chat.message,
      createdAt: chat.createdAt,
      user: {
        _id: chat?._sender?.userId,
        name: chat?._sender?.nickname,
      },
    }))
    return formattedMsgs
  }
  return []
}

export const sortMessageBy = (messages: [], sortBy: string) => {
  return messages.sort((a, b) => new Date(b[sortBy]) - new Date(a[sortBy]))
}

export default formatMessages
