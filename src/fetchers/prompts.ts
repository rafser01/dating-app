import { axios, axiosParams } from './axios'
import { URL_PROMPTS } from './urls'
import { TPrompt } from './prompts.types'

export const getPrompts = async (): Promise<TPrompt[]> => {
  const res = await axios.get(URL_PROMPTS.path(), await axiosParams())
  return res?.data?.data
}
