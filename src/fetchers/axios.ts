import Axios, { AxiosRequestConfig } from 'axios'

import Config from 'react-native-config'
import store from '../store'
import { PUBLIC_URLS } from './urls'

export const axios = Axios.create({
  baseURL: `${Config.API_URL}/api/v2`,
  timeout: 15000,
})
axios.defaults.headers.common['Accept-Language'] = 'en'

export const axiosParams = async () => {
  const access_token = store?.getState()?.auth?.token
  if (!access_token) {
    return {}
  }

  return {
    headers: {
      Authorization: `Bearer ${access_token}`,
    },
  }
}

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

      if (accessToken) {
        customConfig.headers['Authorization'] = `Bearer ${accessToken}`
      } else if (!PUBLIC_URLS.some((el) => customConfig.url.includes(el))) {
        return Promise.reject('No access token')
      }
      return config
    },
    (error) => {
      Promise.reject(error)
    }
  )
}
