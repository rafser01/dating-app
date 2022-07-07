import { storage } from '.'

import messageHandler from './message-handler'
import { QueryClient, QueryCache, Query } from 'react-query'

import { REFRESH_TOKEN_STORAGE } from '../constants/storage'
import { refreshAccessToken } from '../fetchers/auth'

import store, {
  setLoggedIn,
  setRefreshLoading,
  setRefreshToken,
  setToken,
} from '../store'

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: async (error: any, query: Query) => {
      switch (error?.response?.status) {
        case 500:
          console.info(
            'Server error: ',
            error?.response?.status,
            error?.response?.data
          )
          messageHandler.danger(
            JSON.stringify(error?.response?.data || {}),
            false
          )
          break
        case 401: {
          console.info(
            'Server error: ',
            error?.response?.status,
            error?.response?.data
          )
          const refreshToken = await storage.getString(REFRESH_TOKEN_STORAGE)
          if (refreshToken) {
            store?.dispatch(setRefreshLoading(true))
            refreshAccessToken(refreshToken)
              .then(() => {
                store?.dispatch(setRefreshLoading(false))
                queryClient.refetchQueries(query.queryKey)
              })
              .catch((_e) => {
                // TODO: send the error log into sentry
                storage.clear()
                queryClient.clear()
                store?.dispatch(setRefreshLoading(false))
                store?.dispatch(setLoggedIn(false))
                store?.dispatch(setToken(null))
                store?.dispatch(setRefreshToken(null))
                console.info(
                  "Couldn't refresh token: ",
                  _e?.response?.status,
                  _e?.response?.data
                )
              })
          } else {
            store?.dispatch(setLoggedIn(false))
            store?.dispatch(setToken(null))
            store?.dispatch(setRefreshToken(null))
          }
          break
        }
        default:
          break
      }
    },
  }),
})
