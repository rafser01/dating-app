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

export default formatMessages
