import { captureException, Severity } from '@sentry/react-native'
import Axios, { AxiosRequestConfig, AxiosResponse } from 'axios'

import Config from 'react-native-config'
import { MAX_RESPONSE_TIME } from '../constants'
import store from '../store'

import { PUBLIC_URLS } from './urls'

export const axios = Axios.create({
  baseURL: `${Config.API_URL}/api/v2`,
  timeout: 15000,
})
axios.defaults.headers.common['Accept-Language'] = 'en'

/**
 * @description  This interceptor will do following
 *  1. Add access token to header
 *  2. If access token is not available then it will check if the URL is public then it will let the api request to go through
 *  3. If access token is not available and URL is not public then it Reject the request
 *
 * This was done to prevent any extra api calls being made after the user logs out or delete account.
 */
export const initAxiosInterceptor = () => {
  axios.interceptors.request.use(
    (config: AxiosRequestConfig) => {
      const customConfig = config ? { ...config } : {}
      const accessToken = store?.getState()?.auth?.token
      if (config?.headers) {
        config.headers['request-startTime'] = new Date().getTime()
      }

      if (accessToken) {
        customConfig.headers['Authorization'] = `Bearer ${accessToken}`
      } else if (!PUBLIC_URLS.some((el) => customConfig.url === el)) {
        return Promise.reject('No access token')
      }
      return config
    },
    (error) => {
      Promise.reject(error)
    }
  )

  axios.interceptors.response.use((response: AxiosResponse) => {
    const start = response?.config?.headers['request-startTime'] as number
    if (start && typeof parseInt(start) == 'number') {
      const response_time = new Date().getTime() - start

      if (response_time >= MAX_RESPONSE_TIME) {
        captureException(
          new Error(
            `API response time. Response time ${response_time}. Endpoint: ${
              response?.config?.url || ''
            }`
          ),
          { level: Severity.Log }
        )
      }
    }
    return response
  })
}
