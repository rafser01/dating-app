import React, { useEffect, useState, useRef } from 'react'
import Modal from 'react-native-modal'
import { IconButton } from 'react-native-paper'
import { Alert, Platform, View } from 'react-native'
import _ from 'lodash'
import { useMutation } from 'react-query'

import { SUBSCRIPTION_CAROUSEL_DATA } from '../../../constants/subscription'

import { SubscriptionModalProps } from './Subscription.props'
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
import { Text } from '../../../components'
import { Package } from './components/Package'
import { ActivityIndicator } from '../../../components/AccountModal/AccountModal.styled'
import { updateUserProfile } from '../../../fetchers/users'
import { TUserUpdateRequest } from '../../../fetchers/users.types'
import Loader from '../../../components/Loader'
import WebViewModal from '../../../components/WebViewModal'
import { TERMS_OF_SERVICE_URL } from '../../../constants/urls'
import { useDispatch } from 'react-redux'
import { AppDispatch, RootState } from '../../../store'
import { getUserThunk } from '../../../store/user'
import useSubscription from '../../../hooks/use-subscription'
import { useSelector } from 'react-redux'

let currentSlideIndex = 0
let timeOutId
export const Subscription: React.FC<SubscriptionModalProps> = ({
  isSubscriptionVisible,
  close,
}) => {
  const [selectedCarousel, setSelectedCarousel] = useState<number>(0)
  const [selected, setSelected] = useState<number>(-1)
  const [isLoading, setLoading] = useState<boolean>(false)
  const [isPullUser, setPullUser] = useState<boolean>(false)
  const [termsOfServiceVisible, setTermsOfServiceVisible] =
    useState<boolean>(false)

  const dispatch = useDispatch<AppDispatch>()
  const { user } = useSelector((state: RootState) => state.auth)
  const list = useRef()

  const { mutate: mutateUser } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: () => {
        timeOutId = setInterval(() => {
          setPullUser(true)
        }, 2500)
      },
      onError: () => {
        setLoading(false)
        Alert.alert('Subscription failed. Try again')
      },
    }
  )
  const {
    packages,
    requestPurchase,
    isProductsLoading,
    appStoreProducts,
    storeSubscriptionProducts,
  } = useSubscription({
    setLoading,
    mutateUser,
  })
  useEffect(() => {
    if (isPullUser && !user?.subscription) {
      dispatch(getUserThunk())
      setPullUser(false)
    }
    if (user?.subscription && timeOutId && timeOutId !== -1) {
      setLoading(false)
      clearInterval(timeOutId)
      Alert.alert('Thank you for subscribing')
      timeOutId = -1
      close()
    }
  }, [isPullUser])

  useEffect(() => {
    const unsubscribe = setInterval(() => {
      _goToNextPage()
    }, 2500)

    return () => clearInterval(unsubscribe)
  }, [])

  useEffect(() => {
    if (appStoreProducts?.length > 0) {
      Alert.alert(
        'From GetProducts',
        appStoreProducts.map((i) => i.productId)
      )
    }
    if (storeSubscriptionProducts?.length > 0) {
      Alert.alert(
        'From GetSubscription',
        storeSubscriptionProducts.map((i) => i.productId)
      )
    }
  }, [appStoreProducts, storeSubscriptionProducts])

  const _goToNextPage = () => {
    if (!isSubscriptionVisible) return
    if (currentSlideIndex >= SUBSCRIPTION_CAROUSEL_DATA.length - 1)
      currentSlideIndex = -1
    list?.current?.scrollToIndex({
      index: ++currentSlideIndex,
      animated: true,
    })
    setSelectedCarousel(currentSlideIndex)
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
                onPress={() => {
                  setLoading(false)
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
                if (timeOutId && timeOutId == -1) {
                  timeOutId = 0
                }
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
