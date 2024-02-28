import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { RootState } from '../../../store'
import { useNavigation } from '@react-navigation/native'

export const ControlSubscriptionPrompt = () => {
    const {total_number_of_sessions, user} = useSelector((state: RootState) => state.auth)
    const subscription = user?.subscription
    const navigation = useNavigation()
    useEffect(() => {
        let isMounted = true
        console.log(typeof total_number_of_sessions)
        if (total_number_of_sessions == 14) {
            setTimeout(() => {
                console.log(total_number_of_sessions, subscription, isMounted)
                isMounted &&  !subscription && navigation.navigate('SUBSCRIPTION_PROMPT_SCREEN')
            }, 8000);
        }

        return () => {
            isMounted = false
        }
    }, [total_number_of_sessions])

    return <></>
}

