import { useNavigation } from '@react-navigation/native'
import React, { useEffect } from 'react'
import { RootState } from '../../../store'
import { useSelector } from 'react-redux'

export const ControlAwardsAndScreens = () => {

    const {
   
        user,
     
     
        check_screens,
        awards,
      } = useSelector((state: RootState) => state.auth)
    const navigation = useNavigation()
    useEffect(() => {
        if (awards == 'premium1') {
          navigation.navigate('REFER', {
            screen: 'REFERRAL_RESPONSE',
            params: {
              type: 'success',
            },
          })
        } else if (awards == 'premium1_failed') {
          navigation.navigate('REFER', {
            screen: 'REFERRAL_RESPONSE',
            params: {
              type: 'fail',
            },
          })
        }
      }, [awards])

      useEffect(() => {
        if (
          check_screens?.length &&
          check_screens.includes('referral_premium1_expired') &&
          !user?.has_seen_referral_premium1_expired
        ) {
          setTimeout(() => {
            navigation.navigate('REFER', { screen: 'Expire30DayTrial' })
          }, 3000);
        }
      }, [check_screens])

    return <></>
}