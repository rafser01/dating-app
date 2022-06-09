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
}
export interface PackageProps {
  item: SubscriptionProduct
  index: number
  selected: number
  setSelected: (v: number) => void
}
