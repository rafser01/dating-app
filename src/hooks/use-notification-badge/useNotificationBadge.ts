import { QueryClient } from 'react-query'
import * as Notifications from 'expo-notifications'

import { getCounters, getUserInterested } from '../../fetchers/users'

const useNotificationBadge = () => {
  const updateBadge = async (queryClient: null | QueryClient) => {
    const countersData = await getCounters()
    if (!countersData) return
    const likes = countersData?.number_likes
    const matches = countersData?.number_matches
    const total = likes + matches
    if (total > 0) {
      Notifications.setBadgeCountAsync(total)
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
