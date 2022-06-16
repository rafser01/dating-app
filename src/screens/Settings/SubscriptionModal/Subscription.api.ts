import { axios } from '../../../fetchers/axios'
import { URL_AUTH, URL_SUBSCRIPTION_PACKAGE } from '../../../fetchers/urls'
import {
  SubscriptionProduct,
  ValidateSubscriptionTokenRequest,
} from './Subscription.props'

export const getSubscriptionPackages = async (osType: 'ios' | 'android') => {
  const url = URL_SUBSCRIPTION_PACKAGE.path({ queryParams: { os: osType } })
  const response = await axios.get(url)
  return response.data?.data?.filter(
    (item: SubscriptionProduct) => item.platform == osType
  )
}
export const validateSubscriptionToken = async (
  body: ValidateSubscriptionTokenRequest,
  userId: string
) => {
  const url = `${URL_AUTH.path()}/${userId}`
  const response = await axios.patch(url, body)
  return response
}
