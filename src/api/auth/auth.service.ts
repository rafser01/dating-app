import { axios } from '../axios'
import {
  CreateOTPResponse,
  RegisterUserOrLoginRequest,
  RegisterUserOrLoginResponse,
} from './auth.types'

class AuthService {
  createOTP = async (phone: string): Promise<CreateOTPResponse> => {
    const res = await axios.post('/otps', { mobile_number: phone })
    return res.data.data
  }

  registerUserOrLogin = async (
    body: RegisterUserOrLoginRequest
  ): Promise<RegisterUserOrLoginResponse> => {
    const res = await axios.post('/users', {
      otp: body.otp,
      request_id: body.requestId,
    })
    return res.data.data
  }
}

export default new AuthService()
