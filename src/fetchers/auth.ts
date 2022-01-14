import { axios } from './axios'
import { URL_AUTH, URL_AUTH_OTPS } from './urls'
import { storage } from '../utils/storage'
import { USER_STORAGE, TOKEN_STORAGE } from '../constants/storage'
import {
  TCreateOTPResponse,
  TRegisterUserOrLoginRequest,
  TRegisterUserOrLoginResponse,
} from './auth.types'
import { TUser } from './users.types'

export const createOTP = async (phone: string): Promise<TCreateOTPResponse> => {
  const res = await axios.post(URL_AUTH_OTPS.path(), { mobile_number: phone })
  return res?.data?.data
}

export const registerUserOrLogin = async (
  body: TRegisterUserOrLoginRequest
): Promise<TRegisterUserOrLoginResponse> => {
  const res = await axios.post(URL_AUTH.path(), {
    otp: body.otp,
    request_id: body.requestId,
  })
  const data = res?.data?.data
  if (data) {
    const { access_token, ...user } = data
    await storage.setString(TOKEN_STORAGE, access_token)
    // TODO: remove it we don't need to store user
    await storage.setObject<TUser>(USER_STORAGE, user)
    axios.defaults.headers.common['Authorization'] = `Bearer ${access_token}`
  }
  return data
}
