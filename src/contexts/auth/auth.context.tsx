import React, { useEffect } from 'react'
import { useState } from 'react'
import { User } from '../../models/user.model'
import { AuthContextType, AuthProviderProps } from './auth.types'
import { axios } from '../../api/axios'
import { storage } from '../../utils/storage'
import { USER_STORAGE, TOKEN_STORAGE } from '../../constants/storage'
import authService, { RegisterUserOrLoginRequest } from '../../api/auth'
import { useHttp } from '../../hooks/use-http/use-http'
import { createGenericContext } from '../../utils/create-generic-context'

const [useAuthContext, AuthContextProvider] =
  createGenericContext<AuthContextType>()

const AuthProvider = ({ children }: AuthProviderProps) => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false)
  const [user, setUser] = useState<User | null>(null)
  const [accessToken, setAccessToken] = useState<string | null>(null)
  const [createOTP, { loading: loadingOTP }] = useHttp(authService.createOTP)
  const [registerUserOrLoginRequest, { loading: loadingLogIn }] = useHttp(
    authService.registerUserOrLogin
  )

  const registerUserOrLogin = async (body: RegisterUserOrLoginRequest) => {
    const data = await registerUserOrLoginRequest(body)
    const { access_token, ...user } = data
    setUser(user)
    setAccessToken(access_token)
    await storage.setString(TOKEN_STORAGE, access_token)
    await storage.setObject<User>(USER_STORAGE, user)
    // Set isLoggedIn to true if the user has already signed up
    axios.defaults.headers.common['Authorization'] = `Bearer ${access_token}`
    return data
  }

  const verifySession = async () => {
    if (accessToken) return
    const token = await storage.getString(TOKEN_STORAGE)
    const user = await storage.getObject<User>(USER_STORAGE)
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
    setAccessToken(token)
    setUser(user)
    // Set isLoggedIn to true if the SignUp flow has been completed
  }

  useEffect(() => {
    verifySession()
  }, [])

  const logout = () => {
    setIsLoggedIn(false)
    setAccessToken(null)
    setUser(null)
    storage.clear()
  }

  return (
    <AuthContextProvider
      value={{
        createOTP,
        registerUserOrLogin,
        loadingOTP,
        isLoggedIn,
        loadingLogIn,
        logout,
        user,
        setIsLoggedIn,
        accessToken,
      }}>
      {children}
    </AuthContextProvider>
  )
}

export { useAuthContext, AuthProvider }
