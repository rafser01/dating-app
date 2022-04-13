import Axios from 'axios'
import { storage } from '../utils/storage'
import { ACCESS_TOKEN_STORAGE } from '../constants/storage'

import { env } from '../config/env'

export const axios = Axios.create({
  baseURL: `${env.API_URL}/api/v2`,
  timeout: 15000,
})
axios.defaults.headers.common['Accept-Language'] = 'en'

export const axiosParams = async () => {
  const access_token = await storage.getString(ACCESS_TOKEN_STORAGE)
  if (!access_token) {
    return {}
  }
  return {
    headers: {
      Authorization: `Bearer ${access_token}`,
    },
  }
}
