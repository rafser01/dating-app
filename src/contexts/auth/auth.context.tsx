import React, { useEffect } from 'react'
import { useState } from 'react'
import { User } from '../../models/user.model'
import { AuthContextType, AuthProviderProps } from './auth.types'
import { axios } from '../../api/axios'
import { storage } from '../../utils/storage'
import {
  USER_STORAGE,
  TOKEN_STORAGE,
  SIGN_UP_STEP_STORAGE,
} from '../../constants/storage'
import authService, { RegisterUserOrLoginRequest } from '../../api/auth'
import { useHttp } from '../../hooks/use-http/use-http'
import { createGenericContext } from '../../utils/create-generic-context'
import userService from '../../api/user'
import * as Amplitude from 'expo-analytics-amplitude'
import { useUserContext } from '../user'

const [useAuthContext, AuthContextProvider] =
  createGenericContext<AuthContextType>()

const AuthProvider = ({ children }: AuthProviderProps) => {
  const {
    updateUserLocationName,
    validateUserProfile,
    updateUserProfileCompleted,
  } = useUserContext()
  const [isInCompleted, setIsInCompleted] = useState<string | null>(null)
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false)
  const [user, setUser] = useState<User | null>(null)
  const [accessToken, setAccessToken] = useState<string | null>(null)
  const [createOTP, { loading: loadingOTP }] = useHttp(authService.createOTP)
  const [registerUserOrLoginRequest, { loading: loadingLogIn }] = useHttp(
    authService.registerUserOrLogin
  )
  const [getMeRequest] = useHttp<User, void>(userService.getMe)

  const registerUserOrLogin = async (body: RegisterUserOrLoginRequest) => {
    const data = await registerUserOrLoginRequest(body)
    const { access_token, ...user } = data
    setUser(user)
    user.location && updateUserLocationName(user.location)
    updateUserProfileCompleted(user.profile_completed)
    setAccessToken(access_token)
    await storage.setString(TOKEN_STORAGE, access_token)
    await storage.setObject<User>(USER_STORAGE, user)
    axios.defaults.headers.common['Authorization'] = `Bearer ${access_token}`
    return data
  }

  const verifySession = async () => {
    if (accessToken) return
    const token = await storage.getString(TOKEN_STORAGE)
    const user = await storage.getObject<User>(USER_STORAGE)
    if (!user || !token) return
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
    setAccessToken(token)
    setUser(user)
    user.location && updateUserLocationName(user.location)
    setIsLoggedIn(true)
    validateUserProfile()
  }

  const getMe = async () => {
    try {
      const data = await getMeRequest()
      setUser(data)
      data.location && updateUserLocationName(data.location)
      await Amplitude.setUserIdAsync(data.id)
      await Amplitude.setUserPropertiesAsync({
        id: data.id,
        mobile_number: data.mobile_number,
      })
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    verifySession()
  }, [])

  const logout = async () => {
    setIsLoggedIn(false)
    setAccessToken(null)
    setUser(null)
    await storage.clear()
  }

  const setInCompletedSession = async (path: string | null) => {
    setIsInCompleted(path)
    if (path) {
      await storage.setString(SIGN_UP_STEP_STORAGE, path)
    } else {
      await storage.remove(SIGN_UP_STEP_STORAGE)
    }
  }

  const getAuthStatus = async () => {
    await storage
      .getString(SIGN_UP_STEP_STORAGE)
      .then((res) => setInCompletedSession(res))
  }

  const clearAuthContext = () => {
    setIsInCompleted(null)
    setIsLoggedIn(false)
    setUser(null)
    setAccessToken(null)
  }

  return (
    <AuthContextProvider
      value={{
        loadingOTP,
        isLoggedIn,
        loadingLogIn,
        user,
        isInCompleted,
        accessToken,
        clearAuthContext,
        createOTP,
        registerUserOrLogin,
        getMe,
        logout,
        getAuthStatus,
        setInCompletedSession,
        setIsLoggedIn,
      }}>
      {children}
    </AuthContextProvider>
  )
}

export { useAuthContext, AuthProvider }
