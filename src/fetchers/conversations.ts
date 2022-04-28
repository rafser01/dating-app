import { axios, axiosParams } from './axios'
import { URL_CONVERSATIONS } from './urls'
import { TConversation, TConversationResponse } from './conversations.types'

export const getConversations = async (): Promise<TConversationResponse> => {
  const res = await axios.get(URL_CONVERSATIONS.path(), await axiosParams())
  return res.data
}

export const getConversation = async (
  channelUrl: string
): Promise<TConversation> => {
  const res = await axios.get(
    URL_CONVERSATIONS.path({ queryParams: { id: channelUrl } }),
    await axiosParams()
  )
  return res.data.data.find(
    (item: TConversation) => item.channel_url === channelUrl
  )
}
