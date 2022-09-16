import React, { useEffect } from 'react'
import { View } from 'react-native'
import FastImage from 'react-native-fast-image'
import { useDispatch } from 'react-redux'
import { useSelector } from 'react-redux'
import { Text } from '../../../components'
import { translate } from '../../../i18n'
import {
  AppDispatch,
  RootState,
  updateRefreshNotificationVisibility,
} from '../../../store'
import BellIcon from '.././../../assets/icons/bell.png'
import { styles } from './RefreshNotification.style'

export const RefreshNotification: React.FC = () => {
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
        <FastImage source={BellIcon} style={styles.image} />
      </View>
      <View>
        <Text align="center" style={styles.text}>
          {translate('discover.willNotifWhenLikeRefresh')}
        </Text>
      </View>
    </View>
  )
}
