import { axios } from './axios'
import { URL_AUTH, URL_AUTH_OTPS, URL_AUTH_REFRESH_TOKEN } from './urls'
import { storage } from '../utils/storage'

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
  setUser,
  onLogout,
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
    referrer: body?.referrer || null,
  })
  const data = res?.data?.data
  if (data) {
    const { access_token, refresh_token } = data
    const userData = data
    delete userData.access_token
    delete userData.refresh_token
    const user = { ...userData }
    if (userData?.id && !userData.pending_signup_step) {
      user.pending_signup_step = 'SIGN_UP_NEW_WELCOME_SCREEN'
    }
    store?.dispatch(setUser(user))
    store?.dispatch(setToken(access_token))
    store?.dispatch(setRefreshToken(refresh_token))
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
  } else {
    await storage.clear()
    store?.dispatch(onLogout()) // logout because we have no tokens
  }
  return data
}
