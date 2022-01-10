import { User } from '../../models'
import { axios } from '../axios'

class RecommendationService {
  private url = '/users/recommendations'
  getUserRecommendations = async (): Promise<User[]> => {
    const res = await axios.get(this.url)
    return res.data.data
  }
}

export default new RecommendationService()
