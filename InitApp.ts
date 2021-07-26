import React, { useEffect } from 'react'
import { useAuthContext } from './src/contexts/auth'
import { usePromptContext } from './src/contexts/prompt'
import { useUserImageContext } from './src/contexts/user-image'
import { useUserQuoteContext } from './src/contexts/user-quote'

const InitApp = () => {
  const { isLoggedIn } = useAuthContext()
  const { getUserImages } = useUserImageContext()
  const { getUserQuotes } = useUserQuoteContext()
  const { getPrompts } = usePromptContext()

  const handleIsLogged = () => {
    getUserImages()
    getUserQuotes()
    getPrompts()
  }

  useEffect(() => {
    if(isLoggedIn) handleIsLogged()
  }, [isLoggedIn])

  return null
}

export default InitApp