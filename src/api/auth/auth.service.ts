import {axios} from './axios'
import { SignInRequest } from './auth.types'

export class AuthService {
  signIn = (data: SignInRequest) => {
    return new Promise(res => res(null))
  }
}

export default new AuthService()
