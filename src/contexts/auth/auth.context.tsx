import React, { useEffect } from 'react'
import { createContext, useState } from 'react'
import { User } from '../../models/user.model'
import { AuthContextType, AuthProviderProps } from './auth.types'
import { axios } from '../../api/axios'
import { storage } from '../../utils/storage'
import { AUTH_STORAGE } from '../../constants/storage'
import { SignInResponse } from '../../api/auth'

export const AuthContext = createContext<AuthContextType>({
  isLoggedIn: false,
  loading: false,
  user: null,
  auth: null,
  signIn: () => null,
  signUp: () => null,
  logout: () => null,
})

const Provider = AuthContext.Provider

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null)
  const [auth, setAuth] = useState<SignInResponse | null>(null)
  const [isLoggedIn, setLoggedIn] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(false)

  useEffect(() => {
    verifySession()
  }, [])

  const signIn = (auth: SignInResponse, cached = true) => {
    axios.defaults.headers.common[
      'Authorization'
    ] = `${auth.tokenType} ${auth.accessToken}`
    setAuth(auth)
    setLoggedIn(true)
    if (cached) storage.setObject<SignInResponse>(AUTH_STORAGE, auth)
  }

  const signUp = () => {
    console.log('Sign up')
  }

  const verifySession = async () => {
    if (auth) return
    setLoading(true)
    const _auth = await storage.getObject<SignInResponse>(AUTH_STORAGE)
    if (!_auth) {
      setLoading(false)
      return
    }
    const expirationDate = new Date(_auth.accessTokenExpiresAt)
    if (new Date().getTime() < expirationDate.getTime()) {
      signIn(_auth, false)
    } else {
      // Use refresh-token
    }
    setLoading(false)
  }

  const logout = () => {
    setLoggedIn(false)
    setAuth(null)
    setUser(null)
    storage.clear()
  }

  return (
    <Provider
      value={{
        loading,
        user,
        auth,
        isLoggedIn,
        logout,
        signIn,
        signUp,
      }}>
      {children}
    </Provider>
  )
}
