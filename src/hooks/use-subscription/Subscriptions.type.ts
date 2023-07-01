import {
  AppStoreProduct,
  SubscriptionProduct,
} from '../../screens/Settings/SubscriptionModal/Subscription.props'

export interface TSubscriptionsHook {
  requestPurchase: (sku: string) => void
  rniapInitialized: boolean
  packages: SubscriptionProduct[]
  isSubscriptionListLoading: boolean
  appStoreProducts: AppStoreProduct[]
  storeSubscriptionProducts?: AppStoreProduct[]
  subscriptions?: AppStoreProduct[]
}
