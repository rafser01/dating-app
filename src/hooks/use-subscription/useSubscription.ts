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
import * as Sentry from '@sentry/react-native'

import {
  AppStoreProduct,
  ReceiptPostRequest,
} from '../../screens/Settings/SubscriptionModal/Subscription.props'
import { SENTRY_LOG } from '../../constants/sentryLog'
import { captureException } from '../../utils/sentry'
import { useSelector } from 'react-redux'
import { RootState } from '../../store'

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
  const { subscriptionProducts, areProductsLoading } = useSelector(
    (state: RootState) => state.commonStore
  )
  const requestPurchase = async (sku: string) => {
    try {
      setLoading(true)
      const result = await requestSubscription(sku)
      if (result?.transactionId) {
        mutateReceipt({
          receipt: JSON.stringify(result),
          platform: Platform.OS,
        })
      } else {
        setLoading(false)
      }
    } catch (error) {
      if (error?.message == 'Cannot connect to iTunes Store') {
        Alert.alert('Simulator not allowed to subscribe')
      }
      Sentry.captureException(
        new Error(
          JSON.stringify({
            type: SENTRY_LOG.purchase_error,
            error: error,
          })
        )
      )
      setLoading(false)
    }
  }
  const __init__ = async () => {
    initConnection()
      .then(async (response) => {
        if (response == true) {
          try {
            if (Platform.OS == 'android') {
              await flushFailedPurchasesCachedAsPendingAndroid()
            }
            const productIds = subscriptionProducts?.map(
              (item) => item.product_id
            )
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
            setIapInitialized(true)
            setStoreSubscriptionProducts(
              productsInSubscriptionMethod as unknown
            )
            setAppStoreproducts(products as unknown as AppStoreProduct[])
          } catch (error) {
            captureException(error as Error, '', '')
          }
        }
      })
      .catch((error) => {
        captureException(error, '', '')
      })
  }
  useEffect(() => {
    if (
      !rniapInitialized &&
      subscriptionProducts &&
      subscriptionProducts.length > 0
    ) {
      __init__()
    }

    return () => {
      endConnection()
    }
  }, [subscriptionProducts])

  return {
    requestPurchase,
    rniapInitialized,
    packages: subscriptionProducts,
    areProductsLoading,
    appStoreProducts,
    storeSubscriptionProducts,
  }
}
export default useSubscription
