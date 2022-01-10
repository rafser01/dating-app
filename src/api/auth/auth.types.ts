import { User } from '../../models/user.model'

export type CreateOTPResponse = {
  request_id: string
  otp: string
}

export type RegisterUserOrLoginRequest = {
  requestId: string
  otp: string
}

export type RegisterUserOrLoginResponse = User & {
  access_token: string
}
