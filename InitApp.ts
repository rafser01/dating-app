import React, { useEffect } from 'react'
import { useAuthContext } from './src/contexts/auth'
import { useUserImageContext } from './src/contexts/user-image'

const InitApp = () => {
  const { isLoggedIn } = useAuthContext()
  const { getUserImages } = useUserImageContext()

  const handleIsLogged = () => {
    getUserImages()
  }

  useEffect(() => {
    if(isLoggedIn) {
      handleIsLogged()
    }
  }, [isLoggedIn])

  return null
}

export default InitApp