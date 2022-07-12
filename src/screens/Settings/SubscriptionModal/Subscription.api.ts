import { axios } from '../../../fetchers/axios'
import {
  URL_SUBSCRIPTION_PACKAGE,
  URL_SUBSCRIPTION_RECEIPT,
} from '../../../fetchers/urls'
import { ReceiptPostRequest, SubscriptionProduct } from './Subscription.props'

export const getSubscriptionPackages = async (osType: 'ios' | 'android') => {
  const url = URL_SUBSCRIPTION_PACKAGE.path({ queryParams: { os: osType } })
  const response = await axios.get(url)
  return response.data?.data?.filter(
    (item: SubscriptionProduct) => item.platform == osType
  )
}
export const updateReceipt = async (body: ReceiptPostRequest) => {
  const url = URL_SUBSCRIPTION_RECEIPT.path()
  return await axios.post(url, body)
}
