import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import store, { AppDispatch, RootState } from '../../../store'
import { sendbird } from '../../../../AppWrapper'
import { useSendbirdContext } from '../../../contexts/senbird'
import { useDispatch } from 'react-redux'
import { setMessages, updateConversations } from '../../../store/matches'
import { sortMessageBy } from '../../../utils/format-messages'
import useNotificationBadge from '../../../hooks/use-notification-badge'
import { useQueryClient } from 'react-query'

export const InItMessaging = () => {
  const { updateBadge } = useNotificationBadge()
  const queryClient = useQueryClient()
  const dispatch = useDispatch<AppDispatch>()
  const { isSendBirdConnected } = useSelector(
    (state: RootState) => state.matches
  )
  const { user } = useSelector((state: RootState) => state.auth)

  const { initSendBird, setUser: setUserInSendBird } = useSendbirdContext()

  useEffect(() => {
    let isMounted = true
    if (!sendbird.currentUser) {
      if (isMounted) initSendBird()
    }
    return () => {
      isMounted = false
      sendbird.removeChannelHandler('channel')
    }
  }, [isSendBirdConnected])

  useEffect(() => {
    const channelHandler = new sendbird.ChannelHandler()
    channelHandler.onMessageReceived = async (channel, message) => {
      dispatch(updateConversations({ ...channel, sort: true, user: user }))
      const messages = store?.getState().matches?.messages
      const previousMessage = messages[channel?.url]
      if (previousMessage) {
        const allMessages = [
          ...new Map(
            [...previousMessage, message].map((message) => [
              message['messageId'],
              message,
            ])
          ).values(),
        ]
        dispatch(
          setMessages({
            ...messages,
            [channel.url]: sortMessageBy(allMessages, 'createdAt'),
          })
        )
      } else {
        // New conversation.
        // dispatch(getConversationsThunk())TODO: try to refetch on PN of new match only
      }
      await updateBadge(queryClient)
    }


    sendbird.addChannelHandler('channel', channelHandler)

    return () => {
      sendbird.removeChannelHandler('channel')
    }
  }, [])

  useEffect(() => {
    if (user?.id && sendbird.currentUser) {
      setUserInSendBird(user)
    }
  }, [user])

  return <></>


}