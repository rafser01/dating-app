import axios from 'axios'
import Config from 'react-native-config'

import { URL_MINIMUM_VERSION } from './urls'

export interface TMinimumVersion {
  minimum_version: string
}

export const getMinimumVersion = async (): Promise<TMinimumVersion> => {
  return await (
    await axios.get(`${Config.API_URL}${URL_MINIMUM_VERSION.path()}`)
  ).data
}
