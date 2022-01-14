import { axios, axiosParams } from './axios'
import { URL_CONVERSATIONS } from './urls'
import { TConversationResponse } from './conversations.types'

export const getConversations = async (): Promise<TConversationResponse> => {
  const res = await axios.get(URL_CONVERSATIONS.path(), await axiosParams())
  return res.data
}
