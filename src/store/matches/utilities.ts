import { TConversation } from '../../fetchers/conversations.types'
import { TUser } from '../../fetchers/users.types'

export const allocate_your_their_message = (
  allotment_of_data: TConversation[],
  user: TUser
) => {
  const theirTernMessages = allotment_of_data?.filter(
    (item) =>
      (item.last_message?.user?.user_id == user?.id ||
        item.last_message?.user?.id == user?.id ||
        item.last_message?._sender?.userId == user?.id) &&
      !item?.last_message?.message?.toLowerCase().includes('start the chat')
  )
  const yourTernMessages = allotment_of_data?.filter((item) => {
    if (
      item.last_message?.user?.id &&
      (item.last_message?.user?.id != user?.id ||
        item?.last_message?.message?.toLowerCase().includes('start the chat'))
    ) {
      return true
    } else if (
      item.last_message?.user?.user_id &&
      (item.last_message?.user?.user_id != user?.id ||
        item?.last_message?.message?.toLowerCase().includes('start the chat'))
    ) {
      return true
    } else if (
      item.last_message?._sender?.userId &&
      (item.last_message?._sender?.userId != user?.id ||
        item?.last_message?.message?.toLowerCase().includes('start the chat'))
    ) {
      return true
    } else {
      return false
    }
  })

  return {
    yourTernMessages,
    theirTernMessages,
  }
}
