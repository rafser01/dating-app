import { User } from '../../models/user.model'
import { axios } from '../axios'
import {  UserUpdateRequest } from './user.types'
import { UserPreference } from '../../models/user-preference.model'

class UserService {
  updateUserProfile = async (body: UserUpdateRequest): Promise<User> => {
    const res = await axios.put('/users/update_profile', body)
    return res.data.data
  }

  getUserPreference = async (): Promise<UserPreference> => {
    const res = await axios.get('/users/preferences')
    return res.data.data
  }

  updateUserPreference = async (
    body: UserPreference
  ): Promise<UserPreference> => {
    const res = await axios.post('/users/update_preferences', body)
    return res.data.data
  }
}

export default new UserService()
