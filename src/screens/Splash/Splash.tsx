import React, { useEffect } from 'react'
import { useTheme } from 'styled-components'
import { LogBox } from 'react-native'
import { MainContainer, ActivityIndicator } from './Splash.styled'
import { SplashNotificationProps } from './Splash.props'
import { storage } from '../../utils/storage'
import { useDispatch } from 'react-redux'
import { getMe } from '../../fetchers/users'
import { TUser } from '../../fetchers/users.types'
import { useQuery } from 'react-query'
import { setRefreshToken, setToken } from '../../store/user'
import { LABLES } from '../../constants/appConstants'
import { useIsFocused } from '@react-navigation/native'
/* eslint @typescript-eslint/no-var-requires: "off" */
const splashImage = require('../../assets/icons/gather-splash-screen.png')

export const Splash = ({ navigation }: SplashNotificationProps) => {
  const isFocused = useIsFocused()
  const { data: authUser, isLoading } = useQuery<TUser, Error>(['Me'], () =>
    getMe()
  )
  const theme = useTheme()
  LogBox.ignoreAllLogs() //Ignore all log notifications
  const dispatch = useDispatch()
  useEffect(() => {
    if (!isFocused) {
      return
    }
    setTimeout(async () => {
      const access_token = await storage.getString('TOKEN')
      const refresh_token = await storage.getString('REFRESH_TOKEN')
      dispatch(setToken(access_token))
      dispatch(setRefreshToken(refresh_token))
      if (
        authUser &&
        authUser?.pending_signup_step !== LABLES.SIGN_UP_WELCOME_SCREEN
      ) {
        navigation.navigate('AUTH_NAVIGATOR', {
          screen: authUser?.pending_signup_step || LABLES.SIGN_UP_EMAIL_SCREEN,
        })
      } else if (
        access_token &&
        refresh_token &&
        authUser?.pending_signup_step === LABLES.SIGN_UP_WELCOME_SCREEN
      ) {
        navigation.navigate('PRIMARY_NAVIGATOR')
      } else if (!access_token && !refresh_token) {
        navigation.navigate('LANDING_SCREEN')
      }
    }, 3000)
  }, [isLoading])

  return (
    <MainContainer source={splashImage} resizeMode="cover">
      <ActivityIndicator size="large" color={theme.colors.white} />
    </MainContainer>
  )
}

export default Splash
