import { User } from '../../models/user.model'
import { axios } from '../axios'
import {
  UserProfileCompletedResponse,
  UserProfileResponse,
  UserUpdateRequest,
} from './user.types'
import { UserPreference } from '../../models/user-preference.model'

class UserService {
  url = '/users'

  validateUserProfile = async (): Promise<UserProfileCompletedResponse> => {
    try {
      const res = await axios.post(`${this.url}/validate_profile`)
      return res.data.data
    } catch (err) {
      return { profile_completed: false }
    }
  }

  updateUserProfile = async (body: UserUpdateRequest): Promise<User> => {
    const res = await axios.put(`${this.url}/update_profile`, body)
    return res.data.data
  }

  getMe = async (): Promise<User> => {
    const res = await axios.get(`${this.url}/me`)
    return res.data.data
  }

  getUserPreference = async (): Promise<UserPreference> => {
    const res = await axios.get(`${this.url}/preferences`)
    return res.data.data
  }

  updateUserPreference = async (
    body: UserPreference
  ): Promise<UserPreference> => {
    const res = await axios.post(`${this.url}/update_preferences`, body)
    return res.data.data
  }

  getUserProfile = async (userId: string): Promise<UserProfileResponse> => {
    const res = await axios.get(`${this.url}/${userId}/profile`)
    return res.data.data
  }

  deleteUserAccount = async (
    reasons: string[]
  ): Promise<{ message: string }> => {
    const res = await axios.post(`${this.url}/delete`, {
      delete_reasons: reasons,
    })
    return res.data.data
  }

  getUserInterested = async (): Promise<User[]> => {
    const res = await axios.get(`${this.url}/interested`)
    return res.data.data
  }
}

export default new UserService()
