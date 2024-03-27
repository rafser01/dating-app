export interface SubscriptionModalProps {
  isSubscriptionVisible: boolean
  close: () => void
}
export interface SubscriptionProduct {
  id: string
  duration: number
  price: number
  order: number
  platform: string
  product_id: string
  price_week: number
}
export interface PackageProps {
  item: SubscriptionProduct
  index: number
  selected: number
  setSelected: (v: number) => void
}
export interface AppStoreProduct {
  countryCode: string
  currency: string
  description: string
  discounts: []
  introductoryPrice: string
  introductoryPriceAsAmountIOS: string
  introductoryPriceNumberOfPeriodsIOS: string
  introductoryPricePaymentModeIOS: string
  introductoryPriceSubscriptionPeriodIOS: string
  localizedPrice: string
  price: string
  productId: string
  subscriptionPeriodNumberIOS: string
  subscriptionPeriodUnitIOS: string
  title: string
  type: string
}

export interface ValidateSubscriptionTokenRequest {
  android_purchase_token: string
  ios_purchase_token: string
}

export interface ReceiptPostRequest {
  receipt: string
  platform: 'ios' | 'android'
}
