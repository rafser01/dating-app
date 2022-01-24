import { axios } from './axios'
import { URL_AUTH, URL_AUTH_OTPS, URL_AUTH_REFRESH_TOKEN } from './urls'
import { storage } from '../utils/storage'
import {
  TOKEN_STORAGE,
  REFRESH_TOKEN_STORAGE,
  IS_PROFILE_COMPLETED,
} from '../constants/storage'
import {
  TCreateOTPResponse,
  TRegisterUserOrLoginRequest,
  TRegisterUserOrLoginResponse,
  TRefreshTokenResponse,
} from './auth.types'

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
    const { access_token, refresh_token, profile_completed } = data
    await storage.setString(TOKEN_STORAGE, access_token)
    await storage.setString(REFRESH_TOKEN_STORAGE, refresh_token)
    if (profile_completed) {
      await storage.setString(IS_PROFILE_COMPLETED, 'true')
    }
    axios.defaults.headers.common['Authorization'] = `Bearer ${access_token}`
  }
  return data
}

export const refreshToken = async (): Promise<TRefreshTokenResponse> => {
  const refresh_token = await storage.getString(REFRESH_TOKEN_STORAGE)
  const res = await axios.post(URL_AUTH_REFRESH_TOKEN.path(), {
    refresh_token,
  })
  const data = res?.data?.data
  if (data) {
    const { access_token } = data
    await storage.setString(TOKEN_STORAGE, access_token)
    axios.defaults.headers.common['Authorization'] = `Bearer ${access_token}`
  }
  return data
}
