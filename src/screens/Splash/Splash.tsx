import React, { useEffect } from 'react'
import { LogBox } from 'react-native'
import { MainContainer } from './Splash.styled'
// import { SplashNotificationProps } from './Splash.props'
// import { storage } from '../../utils/storage'
import { useDispatch } from 'react-redux'
import { getMe } from '../../fetchers/users'
import { TUser } from '../../fetchers/users.types'
import { useQuery } from 'react-query'
import {
  setLoggedIn,
  // setRefreshToken,
  // setToken,
  setUser,
} from '../../store/user'
// import { LABLES } from '../../constants/appConstants'
import { useIsFocused } from '@react-navigation/native'
import { GatherAnimationLogo } from './GatherAnimationLogo'

export const Splash = () => {
  const isFocused = useIsFocused()
  const { data: authUser, isLoading } = useQuery<TUser, Error>(['Me'], () =>
    getMe()
  )
  LogBox.ignoreAllLogs() //Ignore all log notifications
  console.log({ isLoading })

  const dispatch = useDispatch()
  useEffect(() => {
    if (!isFocused || !isLoading) {
      return
    }
    // Note: Ali -> Not sure if setTimeout is needed here anymore, confirm with Karim & Rakin
    const unsubscribe = setTimeout(async () => {
      // TODO:(ALI) Taking token from local storage and moving it over to redux store , instead we can use a persist auth reducer and manage token from there ..
      // Insted of managing in 2 places
      // const access_token = await storage.getString('TOKEN')
      // const refresh_token = await storage.getString('REFRESH_TOKEN')
      // if (access_token) {
      //   dispatch(setToken(access_token))
      // }
      // if (refresh_token) {
      //   dispatch(setRefreshToken(refresh_token))
      // }
      if (authUser) {
        dispatch(setUser(authUser))
        dispatch(setLoggedIn(true))
      }
      // if (
      //   authUser &&
      //   authUser?.pending_signup_step !== LABLES.SIGN_UP_WELCOME_SCREEN
      // ) {
      //   navigation.navigate('AUTH_NAVIGATOR', {
      //     screen: authUser?.pending_signup_step || LABLES.SIGN_UP_EMAIL_SCREEN,
      //   })
      // } else if (
      //   access_token &&
      //   refresh_token &&
      //   authUser?.pending_signup_step === LABLES.SIGN_UP_WELCOME_SCREEN
      // ) {
      //   navigation.navigate('PRIMARY_NAVIGATOR')
      // }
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
