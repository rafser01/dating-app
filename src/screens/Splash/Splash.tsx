import React, { useEffect } from 'react'
import { useTheme } from 'styled-components'
import { LogBox } from 'react-native'
import { MainContainer, ActivityIndicator } from './Splash.styled'
import { SplashNotificationProps } from './Splash.props'
import { storage } from '../../utils/storage'
import { useDispatch } from 'react-redux'
import { setRefreshToken, setToken } from '../../store/user'
/* eslint @typescript-eslint/no-var-requires: "off" */
const splashImage = require('../../assets/icons/gather-splash-screen.png')

export const Splash = ({ navigation }: SplashNotificationProps) => {
  const theme = useTheme()
  LogBox.ignoreAllLogs() //Ignore all log notifications
  const dispatch = useDispatch()
  useEffect(() => {
    setTimeout(async () => {
      const access_token = await storage.getString('TOKEN')
      const refresh_token = await storage.getString('REFRESH_TOKEN')
      dispatch(setToken(access_token))
      dispatch(setRefreshToken(refresh_token))
      if (access_token && refresh_token) {
        navigation.navigate('PRIMARY_NAVIGATOR')
      } else {
        navigation.navigate('LANDING_SCREEN')
      }
    }, 3000)
  }, [])

  return (
    <MainContainer source={splashImage} resizeMode="cover">
      <ActivityIndicator size="large" color={theme.colors.white} />
    </MainContainer>
  )
}

export default Splash
