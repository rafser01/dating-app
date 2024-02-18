import React, { useEffect } from 'react'
import { View } from 'react-native'
import FastImage from 'react-native-fast-image'
import { useDispatch } from 'react-redux'
import { useSelector } from 'react-redux'
import { Text } from '../../../components'
import {
  AppDispatch,
  RootState,
  updateRefreshNotificationVisibility,
} from '../../../store'
import BellIcon from '.././../../assets/icons/bell.png'
import { styles } from './RefreshNotification.style'

export type TRefreshNotification = {
  message?: string
  hasIcon?: boolean
}

export const RefreshNotification: React.FC<TRefreshNotification> = ({
  message,
  hasIcon,
}) => {
  const { shouldRefreshLikesPromptShow } = useSelector(
    (state: RootState) => state.auth
  )
  const dispatch = useDispatch<AppDispatch>()
  useEffect(() => {
    if (shouldRefreshLikesPromptShow) {
      setTimeout(() => {
        dispatch(updateRefreshNotificationVisibility(false))
      }, 3000)
    }
  }, [shouldRefreshLikesPromptShow])
  return (
    <View style={styles.container}>
      <View>
        {hasIcon && <FastImage source={BellIcon} style={styles.image} />}
      </View>
      <View>
        <Text align="center" style={styles.text}>
          {message || ''}
        </Text>
      </View>
    </View>
  )
}
