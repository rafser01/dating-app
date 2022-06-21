import { useEffect, useState } from 'react'
import { Alert, Platform } from 'react-native'
import {
  initConnection,
  getSubscriptions,
  endConnection,
  requestSubscription,
} from 'react-native-iap'
import { useQuery } from 'react-query'
import { TUserUpdateRequest } from '../../fetchers/users.types'
import { getSubscriptionPackages } from '../../screens/Settings/SubscriptionModal/Subscription.api'
import {
  AppStoreProduct,
  SubscriptionProduct,
} from '../../screens/Settings/SubscriptionModal/Subscription.props'

type Props = {
  setLoading?: (v: boolean) => void
  mutateUser?: (body: TUserUpdateRequest) => void
}

const useSubscription = ({ setLoading, mutateUser }: Props) => {
  const [rniapInitialized, setIapInitialized] = useState<boolean>(false)
  const [appStoreProducts, setAppStoreproducts] = useState<AppStoreProduct[]>(
    []
  )
  const { data: packages, isLoading: isProductsLoading } = useQuery<
    SubscriptionProduct[],
    Error
  >(
    ['SubscriptionPackages'],
    () => getSubscriptionPackages(Platform.OS as 'ios' | 'android'),
    {
      initialData: [],
    }
  )
  const requestPurchase = async (sku: string) => {
    try {
      setLoading(true)
      const result = await requestSubscription(sku)
      if (result?.transactionId) {
        mutateUser({
          apple_purchase_receipt: {
            productId: result.productId,
            transactionDate: result.transactionDate,
            transactionId: result.transactionId,
            transactionReceipt: result.transactionReceipt,
          },
        })
      } else {
        setLoading(false)
      }
    } catch (error) {
      setLoading(false)
      Alert.alert('Subscription failed. Try again')
    }
  }
  const __init__ = async () => {
    initConnection()
      .then(async (response) => {
        if (response == true) {
          setIapInitialized(true)
          try {
            const productIds = packages?.map((item) => item.product_id)
            const products = await getSubscriptions(
              Platform.select({
                ios: productIds,
                android: productIds,
              }) as string[]
            )
            setAppStoreproducts(products as unknown as AppStoreProduct[])
          } catch (error) {
            console.warn('Error in products fetch ', error)
          }
        }
      })
      .catch((error) => {
        console.warn('Error in iap connection ', error)
      })
  }
  useEffect(() => {
    if (!rniapInitialized) {
      __init__()
    }

    return () => {
      endConnection()
    }
  }, [])

  return {
    requestPurchase,
    rniapInitialized,
    packages,
    isProductsLoading,
    appStoreProducts,
  }
}
export default useSubscription
