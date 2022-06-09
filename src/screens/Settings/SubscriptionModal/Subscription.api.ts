import { axios } from '../../../fetchers/axios'
import { URL_SUBSCRIPTION_PACKAGE } from '../../../fetchers/urls'

export const getSubscriptionPackages = async (osType: 'ios' | 'android') => {
  const url = URL_SUBSCRIPTION_PACKAGE.path({ queryParams: { os: osType } })
  const response = await axios.get(url)
  return response.data?.data
}
