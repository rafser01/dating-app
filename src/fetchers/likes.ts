import { axios } from './axios'
import { URL_USER_REMAINING_LIKES } from './urls'

export interface TUserRemainingLikes {
  regular: number
  super: number
}
export const getUserRemainingLikes = async (): Promise<TUserRemainingLikes> => {
  return (await axios.get(URL_USER_REMAINING_LIKES.path())).data?.data
}
