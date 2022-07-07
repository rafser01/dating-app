import React, { useEffect, useState, useRef } from 'react'
import Modal from 'react-native-modal'
import { IconButton } from 'react-native-paper'
import { Alert, Platform, View } from 'react-native'
import _ from 'lodash'
import { useMutation } from 'react-query'
import * as Sentry from '@sentry/react-native'
import * as Amplitude from 'expo-analytics-amplitude'

import {
  PACKAGE_DATA,
  SUBSCRIPTION_CAROUSEL_DATA,
} from '../../../constants/subscription'

import {
  ReceiptPostRequest,
  SubscriptionModalProps,
} from './Subscription.props'
import {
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
import { Text } from '../../../components'
import { Package } from './components/Package'
import { ActivityIndicator } from '../../../components/AccountModal/AccountModal.styled'
import Loader from '../../../components/Loader'
import WebViewModal from '../../../components/WebViewModal'
import { useDispatch } from 'react-redux'
import { AppDispatch, RootState } from '../../../store'
import { getUserThunk } from '../../../store/user'
import useSubscription from '../../../hooks/use-subscription'
import { useSelector } from 'react-redux'
import { updateReceipt } from './Subscription.api'
import { FlatList } from 'react-native-gesture-handler'
import { Url } from '../../../constants'
import { SENTRY_LOG } from './Subscription.constant'
import { AMPLITUDE_SUBSCRIPTION } from '../../../constants/amplitude'

let currentSlideIndex = 0
let timeOutId: undefined | ReturnType<typeof setInterval>

export const Subscription: React.FC<SubscriptionModalProps> = ({
  isSubscriptionVisible,
  close,
}) => {
  const [carouselIndex, setCarouselIndex] = useState<number>(0)
  const [selectedProductIndex, setSelectedProductIndex] = useState<number>(0)
  const [isLoading, setLoading] = useState<boolean>(false)
  const [isPullUser, setPullUser] = useState<boolean>(false)
  const [termsOfServiceVisible, setTermsOfServiceVisible] =
    useState<boolean>(false)

  const dispatch = useDispatch<AppDispatch>()
  const { user } = useSelector((state: RootState) => state.auth)
  const list = useRef()

  const { mutate: mutateReceipt } = useMutation(
    (body: ReceiptPostRequest) => updateReceipt(body),
    {
      onSuccess: () => {
        timeOutId = setInterval(() => {
          setPullUser(true)
        }, 2000)
      },
      onError: (e) => {
        console.log('Error from receipt api', e)
        Sentry.captureException(
          new Error(
            JSON.stringify({
              type: SENTRY_LOG.validate_api_error,
              error: e,
            })
          )
        )
        setLoading(false)
        Alert.alert('Error: Subscription receipt api')
      },
    }
  )
  const {
    packages,
    requestPurchase,
    isProductsLoading: areProductsLoading,
  } = useSubscription({
    setLoading,
    mutateReceipt,
  })

  useEffect(() => {
    if (isPullUser && !user?.subscription) {
      dispatch(getUserThunk())
      setPullUser(false)
    }
    if (user?.subscription && timeOutId && timeOutId !== -1) {
      logAmplitude()
      setLoading(false)
      clearInterval(timeOutId)
      Alert.alert('Thank you for subscribing')
      timeOutId = -1
      close()
    }
  }, [isPullUser])

  const logAmplitude = async () => {
    await Amplitude.logEventWithPropertiesAsync(AMPLITUDE_SUBSCRIPTION, {
      $productId: user?.subscription?.product_id,
      duration: PACKAGE_DATA.filter(
        (item) =>
          item.platform == Platform.OS &&
          item.product_id == user?.subscription?.product_id
      )[0].duration,
      $price: PACKAGE_DATA.filter(
        (item) =>
          item.platform == Platform.OS &&
          item.product_id == user?.subscription?.product_id
      )[0].price,
    })
  }

  useEffect(() => {
    let unsubscribe
    if (isSubscriptionVisible) {
      unsubscribe = setInterval(() => {
        _goToNextPage()
      }, 3500)
    }
    return () => unsubscribe && clearInterval(unsubscribe)
  }, [isSubscriptionVisible])

  const _goToNextPage = () => {
    if (currentSlideIndex >= SUBSCRIPTION_CAROUSEL_DATA.length - 1)
      currentSlideIndex = -1
    list?.current?.scrollToIndex({
      index: ++currentSlideIndex,
      animated: true,
    })
    setCarouselIndex(currentSlideIndex)
  }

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
          uri={Url.TERMS_OF_SERVICE}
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
                onPress={() => {
                  if (isLoading) return
                  close()
                }}
                color="white"
                icon={'close'}
                size={30}
              />
            </CarouselCloseView>
            <ModalheaderText>Upgrade to Premium</ModalheaderText>
            <CarouselCloseView></CarouselCloseView>
          </CarouselHeader>

          <HorizontalSliderGroup>
            <FlatList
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
            {areProductsLoading && (
              <ActivityIndicator size={'large'} color="#842BD7" />
            )}
            {[0, 1, 2].map((item, index) => {
              return (
                <Pointer
                  selectedCarousel={carouselIndex}
                  index={index}
                  key={index}
                />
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
                        selected={selectedProductIndex}
                        setSelected={setSelectedProductIndex}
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
                if (timeOutId && timeOutId == -1) {
                  timeOutId = 0
                }
                requestPurchase(packages[selectedProductIndex].product_id)
              } else {
                Alert.alert('No packages available')
              }
            }}
            disabled={
              isLoading ? true : selectedProductIndex == -1 ? true : false
            }>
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
