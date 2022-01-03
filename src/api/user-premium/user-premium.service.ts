import { UserPremium, UserPremiumResponse } from './user-premium.types'
import { axios } from '../axios'

class UserPremiumService {
  url = '/user_premium'

  getUserPremium = async (): Promise<UserPremiumResponse> => {
    const { data } = await axios.get(this.url)
    return data.data
  }

  updateUserPremium = async (
    body: UserPremium
  ): Promise<UserPremiumResponse> => {
    const { data } = await axios.post(this.url, body)
    return data.data
  }
}

export default new UserPremiumService()
