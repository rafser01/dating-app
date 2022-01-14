import { TUser } from './users.types'

export type TCreateOTPResponse = {
  request_id: string
  otp: string
}

export type TRegisterUserOrLoginRequest = {
  requestId: string
  otp: string
}

export type TRegisterUserOrLoginResponse = TUser & {
  access_token: string
}
