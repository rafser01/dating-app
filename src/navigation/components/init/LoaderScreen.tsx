import React, { useEffect } from 'react'

import { GatherAnimationLogo } from '../../../screens/Splash/GatherAnimationLogo'
import { StyleSheet } from 'react-native'

import { SCREEN_HEIGHT } from '../../../constants'
import { useSelector } from 'react-redux'
import { RootState } from '../../../store'

import Animated from 'react-native-reanimated'
import { useNavigation } from '@react-navigation/native'
export const LoaderScreen = () => {
  const { initial_data_status, isImageLoading } = useSelector(
    (state: RootState) => state.commonStore
  )
  const { user } = useSelector((state: RootState) => state.auth)

  const navigation = useNavigation()
  useEffect(() => {
    if (
      initial_data_status.includes(0) &&
      initial_data_status.includes(1) &&
      !isImageLoading
    ) {
      navigation.goBack()
    } else if (initial_data_status.includes(0) && user?.paused) {
      navigation.goBack()
    }
  }, [initial_data_status?.length, isImageLoading])
  return (
    <Animated.View style={styles.loaderAnimationStyle}>
      <GatherAnimationLogo />
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  loaderAnimationStyle: {
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    position: 'absolute',
    paddingTop: SCREEN_HEIGHT / 3,
    flex: 1,
    alignItems: 'center',
  },
})
