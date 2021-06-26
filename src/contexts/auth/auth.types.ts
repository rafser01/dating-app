// Models
import {User} from '../../models/user.model'
import {ReactNode} from 'react'
import { SignInRequest, SignInResponse } from '../../api/auth'

export type AuthContextType = {
  loading: boolean
  user: User | null
  auth: SignInResponse | null
  isLoggedIn: boolean
  logout: () => void
  signIn: (data: SignInResponse) => void
  signUp: () => void
}

export type AuthProviderProps = {
  children: ReactNode
}
