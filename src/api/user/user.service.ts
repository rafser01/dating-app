import { User } from '../../models/user.model'
import { axios } from '../axios'
import { UserUpdateRequest } from './user.types'

class UserService {
  updateUserProfile = async (body: UserUpdateRequest): Promise<User> => {
    const res = await axios.put('/users/update_profile', body)
    return res.data.data
  }
}

export default new UserService()
