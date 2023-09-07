import { useEffect } from 'react'
import { PurchaseError, requestSubscription, useIAP } from 'react-native-iap'
import { TSubscriptionsHook } from './Subscriptions.type'
import { Platform } from 'react-native'
import { captureException } from '../../utils/sentry'
type Props = {
  setLoading?: (v: boolean) => void
  mutateReceipt?: (body: ReceiptPostRequest) => void
}

export const useSubscriptionV2 = ({
  setLoading,
  mutateReceipt,
  subscriptionProducts,
}: Props): TSubscriptionsHook => {
  const {
    subscriptions,
    getSubscriptions,
    getProducts,
    requestPurchase: buyProduct,
    currentPurchase,
    finishTransaction,
  } = useIAP()

  useEffect(() => {
    const checkCurrentPurchase = async () => {
      try {
        if (currentPurchase?.productId || currentPurchase?.transactionReceipt) {
          await finishTransaction({
            purchase: currentPurchase,
            isConsumable: true,
          })
        }
      } catch (error) {
        if (error instanceof PurchaseError) {
          captureException(new Error(`${error.message}`), '', '')
        } else {
          captureException(error, '', '')
        }
      }
    }

    checkCurrentPurchase()
  }, [currentPurchase, finishTransaction])

  useEffect(() => {
    /**
     * if android, getSubscriptions 1,2,3 months and getProducts lifetime
     * else (ios) -> getSubscriptions
     */
    const __init = async () => {
      if (subscriptionProducts) {
        await getSubscriptions({
          skus: subscriptionProducts.map((item) => item.product_id),
        })

        const productIds: string[] = subscriptionProducts?.map(
          (item) => item.product_id
        )
        if (Platform.OS == 'android') {
          const SKUs = Platform.select({
            ios: productIds,
            android: productIds.filter((item) => item.includes('lifetime')),
          })
          await getProducts({ skus: SKUs })
        }
      }
    }
    __init()
  }, [subscriptionProducts])

  const requestPurchase = async (sku: string) => {
    /**
     * if android ->
     *    if sku includes lifetime
     *        call buyProduct with lifetime skus -> [sku]
     *    else -> find the product by sku and assign offerToken
     *
     */
    try {
      if (!subscriptionProducts?.length) {
        return
      }
      setLoading && setLoading(true)
      let result
      if (Platform.OS == 'android' && sku.includes('lifetime')) {
        result = await buyProduct({ skus: [sku] }) //premium_lifetime
      } else {
        let offerToken = ''
        if (
          Platform.OS == 'android' &&
          subscriptions &&
          subscriptions.filter((item) => item.productId == sku).length
        ) {
          offerToken = subscriptions.filter((item) => item.productId == sku)[0]
            .subscriptionOfferDetails[0]?.offerToken
        }
        result = await requestSubscription({
          sku,
          subscriptionOffers: [{ sku, offerToken }],
        })
      }
      const response = Array.isArray(result) ? result[0] : result
      if (response?.transactionId) {
        mutateReceipt({
          receipt: JSON.stringify(response),
          platform: Platform.OS,
        })
      } else {
        setLoading && setLoading(false)
      }
    } catch (error) {
      setLoading && setLoading(false)
      captureException(
        new Error(`SKU/Product id not found in getProducts api ${sku}`),
        '',
        ''
      )
    }
  }

  return {
    requestPurchase,
  }
}
