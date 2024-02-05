import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { RootState } from '../../../store'
import { sendbird } from '../../../../AppWrapper'
import { useSendbirdContext } from '../../../contexts/senbird'

export const InItMessaging = () => {
    const { isSendBirdConnected } = useSelector(
    (state: RootState) => state.matches
  )

  const { initSendBird } = useSendbirdContext()

  useEffect(() => {
    let isMounted = true
    if (!sendbird.currentUser) {
        if(isMounted) initSendBird()
    } 
    return () => {
        isMounted = false
      sendbird.removeChannelHandler('channel')
    }
  }, [isSendBirdConnected])

  return <></>


}