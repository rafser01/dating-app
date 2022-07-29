import { QueryClient } from 'react-query'
import * as Notifications from 'expo-notifications'

import { getCounters, getUserInterested } from '../../fetchers/users'
import { captureException } from '../../utils/sentry'
import { SENTRY_LOG } from '../../constants/sentryLog'

const useNotificationBadge = () => {
  const updateBadge = async (queryClient: null | QueryClient) => {
    const { status: existingStatus } = await Notifications.getPermissionsAsync()
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync()
      if (status !== 'granted') {
        captureException(
          new Error('Notification permission denied by user'),
          SENTRY_LOG.NOTIFICATION_PERMISSION_DENIED,
          ''
        )
        return
      }
    }
    let countersData
    try {
      countersData = await getCounters()
    } catch (error) {
      await Notifications.setBadgeCountAsync(0)
      captureException(error as Error, SENTRY_LOG.GET_COUNTERS_API_ERROR, '')
    }
    if (!countersData) return
    const likes = countersData?.number_likes
    const matches = countersData?.number_matches
    const total = likes + matches
    if (total > 0) {
      await Notifications.setBadgeCountAsync(total)
    } else {
      await Notifications.setBadgeCountAsync(0)
    }
    if (queryClient) {
      await queryClient.invalidateQueries('Counters')
      await queryClient.prefetchQuery(['UserInterested'], () =>
        getUserInterested()
      )
    }
  }

  return {
    updateBadge,
  }
}

export default useNotificationBadge
