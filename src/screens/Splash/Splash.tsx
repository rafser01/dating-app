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
import useNotificationBadge from '../../hooks/use-notification-badge'
import { getInitialAttributeFromBranch } from '../../utils/branch-sdk'

export const Splash = () => {
  const isFocused = useIsFocused()
  const { updateBadge } = useNotificationBadge()
  const {
    data: authUser,
    isLoading,
    error,
  } = useQuery<TUser, Error>(['Me'], () => getMe())
  LogBox.ignoreAllLogs() //Ignore all log notifications

  const dispatch = useDispatch()
  useEffect(() => {
    if (!isFocused || !isLoading) {
      return
    }
    if (authUser) {
      dispatch(setUser(authUser))
      dispatch(setLoggedIn(true))
    }
  }, [isLoading])

  useEffect(() => {
    if (error) {
      updateBadge(null)
    }
  }, [error])
  useEffect(() => {
    getInitialAttributeFromBranch()
  }, [])
  return (
    <MainContainer>
      <GatherAnimationLogo />
    </MainContainer>
  )
}

export default Splash
