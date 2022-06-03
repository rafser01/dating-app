export interface SubscriptionModalProps {
  isSubscriptionVisible: boolean
  close: () => void
}
export interface SubscriptionProduct {
  id: string
  months: number
  price: number
}
export interface PackageProps {
  item: SubscriptionProduct
  index: number
  selected: number
  setSelected: (v: number) => void
}
