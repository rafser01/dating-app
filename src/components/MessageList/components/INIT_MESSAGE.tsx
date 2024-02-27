import React, {
  forwardRef,
  memo,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react'
import { useSelector } from 'react-redux'
import {
  AppDispatch,
  RootState,
  setMatchedUserQuotes,
  setUsers,
} from '../../../store'
import { useSendbirdContext } from '../../../contexts/senbird'
import { TUser } from '../../../fetchers/users.types'
import { useDispatch } from 'react-redux'
import {
  setGrades,
  setMessages,
  updateConversations,
  updateMessageConfigs,
} from '../../../store/matches'
import { captureException } from '../../../utils/sentry'
import { MESSAGE_QUERY_LIMIT } from '../../../constants'
import { SENTRY_LOG } from '../../../constants/sentryLog'
import { sortMessageBy } from '../../../utils/format-messages'
import { getUserProfile } from '../../../fetchers/users'
import { getUserQuotes } from '../../../fetchers/user_quotes'
import { TUserQuote } from '../../../fetchers/user_quotes.types'
import { getMatch } from '../../../fetchers/matches'
import { Matches } from '../../../fetchers/matches/Maches.props'
import { compareAndDispatchIfChanged } from '../../../navigation/utils/diffs'

/**
 * Checklist
 * refetchEarlierMessage
 * onLogout check is all redux store data removing or not
 */
type SetFunction = (v: boolean) => void
type Props = {
  setInitializationStatus: SetFunction
  setLoadingEarlierMessage: SetFunction
  setNoMoreMessages: SetFunction
  compareAndUpdate: (me: TUser, friend: TUser) => void
  is_initialization_completed?: boolean
}

const Component: React.FC<Props> = forwardRef(
  (
    {
      setLoadingEarlierMessage,
      setNoMoreMessages,
      setInitializationStatus,
      compareAndUpdate,
      is_initialization_completed,
    },
    ref
  ) => {
    const {
      setUser,
      sendMessageByChannel,
      fetchMessagesByChannelUrl,
      markAsRead,
      listQuery,
    } = useSendbirdContext()
    const dispatch = useDispatch<AppDispatch>()
    const {
      message_configs,
      messages: messagesList,
      conversation,
      grades,
    } = useSelector((state: RootState) => state.matches)
    const channel_url = conversation?.channel_url ?? ''
    const {
      user: logged_in_user,
      users,
      matchedUserQuotes,
    } = useSelector((state: RootState) => state.auth)
    const friend =
      conversation?.members?.find(
        (member) => member?.user_id !== logged_in_user?.id
      ) || {}

    const existing_data = useRef([]) // ['users', 'quotes']

    const init = () => {
      if (!friend?.user_id || !channel_url) return
      const actions = () => {
        const fetchMessages = () => {
          fetchMessagesByChannelUrl(channel_url).then(() => {
            markAsRead(channel_url)
            setInitializationStatus(true)
          })
        }

        // 1
        const fetUserQuotes = (callBack) => {
          if (
            matchedUserQuotes &&
            friend?.user_id &&
            !matchedUserQuotes[friend?.user_id]
          ) {
            getUserQuotes(friend.user_id).then((response: TUserQuote[]) => {
              dispatch(
                setMatchedUserQuotes({
                  key: friend.user_id,
                  value: response,
                })
              )
              callBack()
            })
          } else {
            callBack()
            existing_data.current.push('quotes')
          }
        }

        // 2
        const fetchMatches = (callBack) => {
          if (!grades || !grades[channel_url]) {
            getMatch(channel_url).then((response: Matches) => {
              dispatch(
                setGrades({
                  key: channel_url,
                  value: response,
                })
              )
              callBack()
            })
          } else {
            callBack()
          }
        }
        if (!users || !users[friend?.user_id]) {
          friend?.user_id &&
            getUserProfile(friend.user_id).then((response) => {
              dispatch(setUsers(response))
              compareAndUpdate({}, response)
              fetUserQuotes(() => fetchMatches(fetchMessages))
            })
        } else {
          compareAndUpdate({}, users[friend?.user_id])
          fetUserQuotes(() => fetchMatches(fetchMessages))
          existing_data.current.push('users')
        }
      }

      actions()
    }
    useEffect(() => {
      init()
    }, [channel_url, friend?.user_id])
    useEffect(() => {
      if (is_initialization_completed && users) {
        if (existing_data.current.includes('users') && friend?.user_id) {
          getUserProfile(friend.user_id).then((response) => {
            compareAndDispatchIfChanged(
              response,
              users[friend?.user_id],
              () => {
                dispatch(setUsers(response))
              }
            )
          })
        }
        if (
          matchedUserQuotes &&
          existing_data.current.includes('quotes') &&
          friend?.user_id
        ) {
          getUserQuotes(friend.user_id).then((response: TUserQuote[]) => {
            compareAndDispatchIfChanged(
              response,
              matchedUserQuotes[friend?.user_id],
              () => {
                dispatch(
                  setMatchedUserQuotes({
                    key: friend.user_id,
                    value: response,
                  })
                )
              }
            )
          })
        }
      }
    }, [is_initialization_completed])

    useImperativeHandle(ref, () => ({
      refetchEarlierMessage: () => {
        const channelUrl = channel_url
        if (
          !channelUrl ||
          !message_configs ||
          !messagesList ||
          !listQuery ||
          listQuery?.isLoading
        )
          return
        const config = message_configs?.[channel_url]
        if (config && config?.hasMore) return
        // if (!listQuery || listQuery?.isLoading) return

        if (listQuery?.hasMore) {
          setLoadingEarlierMessage(true)
          listQuery.limit = MESSAGE_QUERY_LIMIT
          listQuery.reverse = true

          listQuery.load((listMessages, error) => {
            setLoadingEarlierMessage(false)
            if (error) {
              captureException(
                error,
                SENTRY_LOG.SENDBIRD,
                'Error during fetch messages'
              )
              return
            }
            const channelMessages = messagesList[channelUrl]
            // Merge and Remove duplicate messages
            const allMessages = [
              ...new Map(
                [...channelMessages, ...listMessages].map((message) => [
                  message['messageId'],
                  message,
                ])
              ).values(),
            ]
            dispatch(
              setMessages({
                ...messagesList,
                [channelUrl]: sortMessageBy(allMessages, 'createdAt'), // Sorted based on created date
              })
            )
          })
        } else {
          setNoMoreMessages(false)
          dispatch(
            updateMessageConfigs({
              key: channelUrl,
              hasMore: false,
            })
          )
        }
      },

      sendMessage: async (user: TUser, message: string) => {
        if (!channel_url) return
        try {
          const messageResponse = await sendMessageByChannel(
            channel_url,
            user,
            message
          )
          dispatch(
            updateConversations({
              url: channel_url,
              lastMessage: { ...messageResponse, user: logged_in_user },
              unreadMessageCount: 0,
              sort: true,
              user: logged_in_user,
            })
          )
          const previousMessages = messagesList?.[channel_url] || []
          if (
            previousMessages &&
            !previousMessages.some(
              (message) => message?.messageId == messageResponse?.messageId
            )
          ) {
            const withLatestMessage = [messageResponse, ...previousMessages]
            dispatch(
              setMessages({
                ...messagesList,
                [channel_url]: withLatestMessage,
              })
            )
          }
        } catch (error) {
          captureException(
            new Error(`Send message error in 325 ${error}`),
            '',
            ''
          )
        }
      },
    }))
    useEffect(() => {
      let isMounted = true
      if (logged_in_user) {
        //   if (isMounted) setShowNotification(!authUser.push_enabled_new_messages)
        if (isMounted) setUser(logged_in_user)
      }
      return () => {
        isMounted = false
      }
    }, [logged_in_user])
    return null
  }
)

export const INIT_MESSAGE = memo(Component, () => true)
