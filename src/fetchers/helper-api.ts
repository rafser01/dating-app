import { axios } from './axios'
import { TFeatureFlagsResponse } from './types/THelperApi'
import { URL_FEATURE_FLAGS } from './urls'

export const getFeatureFlags = async (): Promise<TFeatureFlagsResponse> => {
  const res = await axios.get(URL_FEATURE_FLAGS.path())
  return res.data.data
}
