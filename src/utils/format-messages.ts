import { IMessage } from 'react-native-gifted-chat'
import SendBird from 'sendbird'

function formatMessages(
  messages: (
    | SendBird.UserMessage
    | SendBird.FileMessage
    | SendBird.AdminMessage
  )[]
): IMessage[] | null {
  if (messages.length > 0) {
    const listMessages = messages as SendBird.UserMessage[];
    const formattedMsgs: IMessage[] = listMessages.map((chat) => {
      return {
        _id: chat.channelUrl,
        text: chat.message,
        createdAt: chat.createdAt,
        user: {
          _id: chat.sender.userId,
          name: chat.sender.nickname,
        },
      }
    })
    return formattedMsgs
  }
  return null
}

export default formatMessages
