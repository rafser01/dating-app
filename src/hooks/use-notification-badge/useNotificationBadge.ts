import { QueryClient } from 'react-query'
import * as Notifications from 'expo-notifications'

import { getCounters } from '../../fetchers/users'
import { captureException } from '../../utils/sentry'
import { SENTRY_LOG } from '../../constants/sentryLog'
import store from '../../store'
import { getUserInterestedThunk } from '../../store/likes'

const useNotificationBadge = () => {
  const updateBadge = async (queryClient: null | QueryClient) => {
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
      await queryClient.invalidateQueries({ queryKey: ['Counters'] })
      store?.dispatch(getUserInterestedThunk())
      await queryClient.invalidateQueries({ queryKey: ['UserRecommendations'] })
    }
  }

  return {
    updateBadge,
  }
}

export default useNotificationBadge
