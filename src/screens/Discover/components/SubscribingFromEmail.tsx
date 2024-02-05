import React, { memo, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { RootState } from '../../../store'
import { Alert } from 'react-native'
import { useNavigation } from '@react-navigation/native'

export const SubscribingFromEmail = () => {
    const navigation = useNavigation()
    const { 
        isSubscriptionVisibleFromEmail } = useSelector(
        (state: RootState) => state.commonStore
      )
      const {
 
        user,
     
      } = useSelector((state: RootState) => state.auth)
      useEffect(() => {
        let isMounted = true
        if (isSubscriptionVisibleFromEmail && user?.subscription && isMounted) {
          Alert.alert(
            'Subscription',
            'You are already enrolled as a premium user.',
            [
              {
                text: 'OK',
                onPress: () => navigation.navigate('SUBSCRIPTION_SCREEN'),
              },
            ]
          )
          return
        }
        if (isSubscriptionVisibleFromEmail && !user?.subscription) {
          // if (isMounted) setIsSubscriptionVisible(true)
          navigation.navigate('SUBSCRIPTION_SCREEN')
        }
        return () => {
          isMounted = false
        }
      }, [isSubscriptionVisibleFromEmail])
      

    return <></>
}