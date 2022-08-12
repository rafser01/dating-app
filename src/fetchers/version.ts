import { axios } from './axios'
import { URL_MINIMUM_VERSION } from './urls'

export interface TMinimumVersion {
  minimum_version: string
}

export const getMinimumVersion = async (): Promise<TMinimumVersion> => {
  return await axios.get(URL_MINIMUM_VERSION.path())
}
