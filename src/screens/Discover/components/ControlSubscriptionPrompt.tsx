import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { RootState } from '../../../store'
import { useNavigation } from '@react-navigation/native'
import { SUBSCRIPTION_PROMPT_SHOWN_ON_SESSION } from '../../../constants/config'

export const ControlSubscriptionPrompt = () => {
  const {
    total_number_of_sessions,
    user,
    seen_subscription_prompt_at_10th_session,
  } = useSelector((state: RootState) => state.auth)
  const subscription = user?.subscription
  const navigation = useNavigation()
  useEffect(() => {
    let isMounted = true
    if (
      !seen_subscription_prompt_at_10th_session &&
      total_number_of_sessions == SUBSCRIPTION_PROMPT_SHOWN_ON_SESSION
    ) {
      setTimeout(() => {
        isMounted &&
          !subscription &&
          navigation.navigate('SUBSCRIPTION_PROMPT_SCREEN', {
            type: '10th_session',
          })
      }, 5000)
    }

    return () => {
      isMounted = false
    }
  }, [total_number_of_sessions, seen_subscription_prompt_at_10th_session])

  return <></>
}
