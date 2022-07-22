import Axios from 'axios'

import Config from 'react-native-config'
import store from '../store'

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

export const initAxiosInterceptor = () => {
  axios.interceptors.request.use(
    (config) => {
      const customConfig = config ? { ...config } : {}
      const accessToken = store?.getState()?.auth?.token
      if (accessToken) {
        customConfig.headers['Authorization'] = `Bearer ${accessToken}`
      }
      return config
    },
    (error) => {
      Promise.reject(error)
    }
  )
}
