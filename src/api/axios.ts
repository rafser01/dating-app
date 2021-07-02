import Axios from 'axios'

import { env } from '../config/env'

export const axios = Axios.create({
  baseURL: `${env.API_URL}/api/v2`,
  timeout: 15000,
})

axios.defaults.headers.common['Accept-Language'] = 'en'
