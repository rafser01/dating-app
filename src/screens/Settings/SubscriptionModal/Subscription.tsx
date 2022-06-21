import React, { useEffect, useState, useRef } from 'react'
import Modal from 'react-native-modal'
import { IconButton } from 'react-native-paper'
import { Alert, Platform, View } from 'react-native'
import _ from 'lodash'
import { useMutation, useQuery } from 'react-query'
import {
  initConnection,
  getSubscriptions,
  endConnection,
  requestSubscription,
} from 'react-native-iap'

import { SUBSCRIPTION_CAROUSEL_DATA } from '../../../constants/subscription'

import {
  AppStoreProduct,
  SubscriptionModalProps,
  SubscriptionProduct,
} from './Subscription.props'
import {
  Carousel,
  CarouselCloseView,
  CarouselContainer,
  CarouselHeader,
  CarouselImage,
  CarouselItem,
  CarouselItemDescription,
  CarouselItemGroup,
  HorizontalSliderGroup,
  ModalheaderText,
  PackageItemContainer,
  PackagesContainer,
  Pointer,
  PointerContainer,
  PressableContinue,
  PressableText,
  styles,
  TermsGroup,
  TermsText,
} from './Subscription.styled'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants/layout'
import { getSubscriptionPackages } from './Subscription.api'
import { Text } from '../../../components'
import { Package } from './components/Package'
import { ActivityIndicator } from '../../../components/AccountModal/AccountModal.styled'
import { updateUserProfile } from '../../../fetchers/users'
import { TUserUpdateRequest } from '../../../fetchers/users.types'
import Loader from '../../../components/Loader'
import WebViewModal from '../../../components/WebViewModal'
import { TERMS_OF_SERVICE_URL } from '../../../constants/urls'
import { useDispatch } from 'react-redux'
import { AppDispatch } from '../../../store'
import { getUserThunk } from '../../../store/user'

let currentSlideIndex = 0

export const Subscription: React.FC<SubscriptionModalProps> = ({
  isSubscriptionVisible,
  close,
}) => {
  const [selectedCarousel, setSelectedCarousel] = useState<number>(0)
  const [selected, setSelected] = useState<number>(-1)
  const [rniapInitialized, setIapInitialized] = useState<boolean>(false)
  const [, setAppStoreproducts] = useState<AppStoreProduct[]>([])
  const [isLoading, setLoading] = useState<boolean>(false)
  const [termsOfServiceVisible, setTermsOfServiceVisible] =
    useState<boolean>(false)

  const dispatch = useDispatch<AppDispatch>()
  const list = useRef()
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

  const { mutate: mutateUser } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: () => {
        setLoading(false)
        dispatch(getUserThunk())
        Alert.alert('Thank you for subscribing')
      },
      onError: () => {
        setLoading(false)
        Alert.alert('Subscription failed. Try again')
      },
    }
  )
  useEffect(() => {
    const unsubscribe = setInterval(() => {
      _goToNextPage()
    }, 2500)

    return () => clearInterval(unsubscribe)
  }, [])

  const _goToNextPage = () => {
    if (currentSlideIndex >= SUBSCRIPTION_CAROUSEL_DATA.length - 1)
      currentSlideIndex = -1

    list?.current?.scrollToIndex({
      index: ++currentSlideIndex,
      animated: true,
    })
    setSelectedCarousel(currentSlideIndex)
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
            setAppStoreproducts(products as AppStoreProduct[])
          } catch (error) {
            console.warn('Error in products fetch ', error)
          }
        }
      })
      .catch((error) => {
        console.warn('Error in iap connection ', error)
      })
  }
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
  useEffect(() => {
    if (!rniapInitialized) {
      __init__()
    }

    return () => {
      endConnection()
    }
  }, [])

  let i = 0
  return (
    <Modal
      style={styles.modal}
      onBackdropPress={close}
      isVisible={isSubscriptionVisible}
      animationIn={'slideInUp'}
      animationOut={'slideOutDown'}>
      <View style={styles.modalContainer}>
        <WebViewModal
          uri={TERMS_OF_SERVICE_URL}
          visible={termsOfServiceVisible}
          onRequestClose={() => {
            setTermsOfServiceVisible(false)
          }}
        />
        {/** Section  carousel **/}
        <CarouselContainer>
          <CarouselHeader>
            <CarouselCloseView>
              <IconButton
                onPress={close}
                color="white"
                icon={'close'}
                size={30}
              />
            </CarouselCloseView>
            <ModalheaderText>Upgrade to Premium</ModalheaderText>
            <CarouselCloseView></CarouselCloseView>
          </CarouselHeader>
          <HorizontalSliderGroup>
            <Carousel
              ref={list}
              width={SCREEN_WIDTH}
              height={SCREEN_HEIGHT * 0.22}
              data={SUBSCRIPTION_CAROUSEL_DATA}
              horizontal={true}
              scrollEnabled={false}
              renderItem={({ item, index }) => {
                return (
                  <CarouselItem key={index}>
                    <CarouselItemGroup>
                      <CarouselImage source={item.icon} />
                    </CarouselItemGroup>
                    <CarouselItemGroup>
                      <CarouselItemDescription>
                        {item.description}
                      </CarouselItemDescription>
                    </CarouselItemGroup>
                  </CarouselItem>
                )
              }}
            />
          </HorizontalSliderGroup>
        </CarouselContainer>
        {/** packages */}
        <PackagesContainer>
          <PointerContainer>
            {isProductsLoading && (
              <ActivityIndicator size={'large'} color="#842BD7" />
            )}
            {[0, 1, 2].map((item, index) => {
              return (
                <Pointer
                  selectedCarousel={selectedCarousel}
                  index={index}
                  key={index}></Pointer>
              )
            })}
          </PointerContainer>
          <PackageItemContainer>
            {_.chunk(packages, 2).map((rowArray, index) => {
              {
                /** package row */
              }
              return (
                <View key={index} style={{ flexDirection: 'row' }}>
                  {rowArray.map((item) => {
                    i++
                    return (
                      <Package
                        key={i}
                        item={item}
                        index={i - 1}
                        selected={selected}
                        setSelected={setSelected}
                      />
                    )
                  })}
                </View>
              )
            })}
          </PackageItemContainer>
          <TermsGroup>
            <PressableText>
              <TermsText>Recurring billing, cancel any time.</TermsText>
              <TermsText>
                {`By tapping the Continue, your payment will be charged to your ${
                  Platform.OS == 'android' ? 'Google Play' : 'App Store'
                } account, and your subscription will automatically renew for the same package length at the same price until you cancel in settings in the ${
                  Platform.OS == 'android' ? 'Google Play store' : 'App Store'
                }. By tapping continue, you agree to our`}
                <TermsText
                  onPress={() => setTermsOfServiceVisible(true)}
                  style={{ textDecorationLine: 'underline' }}>
                  {' '}
                  Terms.
                </TermsText>
              </TermsText>
            </PressableText>
          </TermsGroup>
          <PressableContinue
            onPress={() => {
              if (packages) {
                requestPurchase(packages[selected].product_id)
              } else {
                Alert.alert('No packages available')
              }
            }}
            disabled={isLoading ? true : selected == -1 ? true : false}>
            {isLoading ? (
              <Loader color="white" size={24} />
            ) : (
              <Text color="white" font="nats" weight="600" size={22}>
                Continue
              </Text>
            )}
          </PressableContinue>
        </PackagesContainer>
      </View>
    </Modal>
  )
}
