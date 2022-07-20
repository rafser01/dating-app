import React, { useEffect } from 'react'
import { LogBox } from 'react-native'
import { MainContainer } from './Splash.styled'
import { useDispatch } from 'react-redux'
import { getMe } from '../../fetchers/users'
import { TUser } from '../../fetchers/users.types'
import { useQuery } from 'react-query'
import { setLoggedIn, setUser } from '../../store/user'
import { useIsFocused } from '@react-navigation/native'
import { GatherAnimationLogo } from './GatherAnimationLogo'

export const Splash = () => {
  const isFocused = useIsFocused()
  const { data: authUser, isLoading } = useQuery<TUser, Error>(['Me'], () =>
    getMe()
  )
  LogBox.ignoreAllLogs() //Ignore all log notifications

  const dispatch = useDispatch()
  useEffect(() => {
    if (!isFocused || !isLoading) {
      return
    }
    // Note: Ali -> Not sure if setTimeout is needed here anymore, confirm with Karim & Rakin
    const unsubscribe = setTimeout(async () => {
      if (authUser) {
        dispatch(setUser(authUser))
        dispatch(setLoggedIn(true))
      }
    }, 3000)
    return () => {
      unsubscribe && clearTimeout(unsubscribe)
    }
  }, [isLoading])

  return (
    <MainContainer>
      <GatherAnimationLogo />
    </MainContainer>
  )
}

export default Splash
