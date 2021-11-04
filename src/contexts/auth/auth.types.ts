import { ReactNode } from 'react'
import {
  CreateOTPResponse,
  RegisterUserOrLoginRequest,
  RegisterUserOrLoginResponse,
} from '../../api/auth'
import { User } from '../../models/user.model'

export type AuthContextType = {
  createOTP: (phone: string) => Promise<CreateOTPResponse>
  loadingOTP: boolean
  registerUserOrLogin: (
    phone: RegisterUserOrLoginRequest
  ) => Promise<RegisterUserOrLoginResponse>
  loadingLogIn: boolean
  setIsLoggedIn: (logged: boolean) => void
  isLoggedIn: boolean
  logout: () => void
  getMe: () => void
  isInCompleted: string | null
  getAuthStatus: () => void
  clearAuthContext: () => void
  setInCompletedSession: (path: string | null) => void
  user: User | null
  accessToken: string | null
}

export type AuthProviderProps = {
  children: ReactNode
}
