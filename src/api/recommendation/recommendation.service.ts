import { User } from '../../models'
import { axios } from '../axios'

class RecommendationService {
  getUserRecommendations = async (): Promise<User[]> => {
    const res = await axios.get('/users/recommendations')
    return res.data.data
  }
}

export default new RecommendationService()
