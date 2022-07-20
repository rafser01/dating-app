import { axios } from './axios'
import { URL_AUTH, URL_AUTH_OTPS, URL_AUTH_REFRESH_TOKEN } from './urls'
import { storage } from '../utils/storage'
import {
  ACCESS_TOKEN_STORAGE,
  REFRESH_TOKEN_STORAGE,
} from '../constants/storage'
import {
  TCreateOTPResponse,
  TRegisterUserOrLoginRequest,
  TRegisterUserOrLoginResponse,
  TRefreshTokenResponse,
} from './auth.types'
import store from '../store'
import {
  setRefreshToken,
  setToken,
  setReFreshTokenTry,
  setLoggedIn,
  setUser
} from '../store/user'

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
    const { access_token, refresh_token } = data
    const userData = data
    delete userData.access_token
    delete userData.refresh_token
    store?.dispatch(setUser(userData))
    store?.dispatch(setToken(access_token))
    store?.dispatch(setRefreshToken(refresh_token))
    // await storage.setString(ACCESS_TOKEN_STORAGE, access_token)
    // await storage.setString(REFRESH_TOKEN_STORAGE, refresh_token)
  }
  return data
}

export const refreshAccessToken = async (
  refreshToken: string
): Promise<TRefreshTokenResponse> => {
  store.dispatch(setReFreshTokenTry())
  const res = await axios.post(URL_AUTH_REFRESH_TOKEN.path(), {
    refresh_token: refreshToken,
  })
  const data = res?.data?.data
  if (data) {
    const { access_token, refresh_token } = data
    store?.dispatch(setToken(access_token))
    store?.dispatch(setLoggedIn(true))
    store?.dispatch(setRefreshToken(refresh_token))
    // await storage.setString(ACCESS_TOKEN_STORAGE, access_token)
    // await storage.setString(REFRESH_TOKEN_STORAGE, refresh_token)
  }else{
    store?.dispatch(setLoggedIn(false))
    store?.dispatch(setToken(null))
    store?.dispatch(setRefreshToken(null))
    await storage.clear()
  }
  return data
}
