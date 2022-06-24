import { useEffect, useState } from 'react'
import { Alert, Platform } from 'react-native'
import {
  initConnection,
  endConnection,
  requestSubscription,
  getProducts,
  getSubscriptions,
  flushFailedPurchasesCachedAsPendingAndroid,
} from 'react-native-iap'
import { useQuery } from 'react-query'
import { getSubscriptionPackages } from '../../screens/Settings/SubscriptionModal/Subscription.api'
import {
  AppStoreProduct,
  ReceiptPostRequest,
  SubscriptionProduct,
} from '../../screens/Settings/SubscriptionModal/Subscription.props'

type Props = {
  setLoading?: (v: boolean) => void
  mutateReceipt?: (body: ReceiptPostRequest) => void
}

const useSubscription = ({ setLoading, mutateReceipt }: Props) => {
  const [rniapInitialized, setIapInitialized] = useState<boolean>(false)
  const [appStoreProducts, setAppStoreproducts] = useState<AppStoreProduct[]>(
    []
  )

  const [storeSubscriptionProducts, setStoreSubscriptionProducts] = useState<
    AppStoreProduct[]
  >([])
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
        // const receipt = Platform.OS == 'android' ? result?.purchaseToken : result.transactionReceipt;
        mutateReceipt({
          receipt: JSON.stringify(result),
          platform: Platform.OS,
        })
      } else {
        setLoading(false)
      }
    } catch (error) {
      console.log('error ', error)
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
            if (Platform.OS == 'android') {
              await flushFailedPurchasesCachedAsPendingAndroid()
            }
            const productIds = packages?.map((item) => item.product_id)
            const products = await getProducts(
              Platform.select({
                ios: productIds,
                android: productIds,
              }) as string[]
            )
            const productsInSubscriptionMethod = await getSubscriptions(
              Platform.select({
                ios: productIds,
                android: productIds,
              }) as string[]
            )
            setStoreSubscriptionProducts(
              productsInSubscriptionMethod as unknown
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
    if (!rniapInitialized && packages && packages.length > 0) {
      __init__()
    }

    return () => {
      endConnection()
    }
  }, [packages])

  return {
    requestPurchase,
    rniapInitialized,
    packages,
    isProductsLoading,
    appStoreProducts,
    storeSubscriptionProducts,
  }
}
export default useSubscription
