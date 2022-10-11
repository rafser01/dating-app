import { TUser } from './users.types'

export type TCreateOTPResponse = {
  request_id: string
  otp: string
}

export type TRegisterUserOrLoginRequest = {
  requestId: string
  otp: string
  referrer?: string
}

export type TRegisterUserOrLoginResponse = TUser & {
  access_token: string
  refresh_token: string
}

export type TRefreshTokenResponse = TUser & {
  access_token: string
}
