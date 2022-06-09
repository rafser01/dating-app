import React, { useEffect, useState } from 'react'
import Modal from 'react-native-modal'
import { IconButton } from 'react-native-paper'
import { Platform, View } from 'react-native'
import _ from 'lodash'
import { useQuery } from 'react-query'
// import {connectAsync, disconnectAsync, setPurchaseListener, getProductsAsync} from 'expo-in-app-purchases'
import { initConnection, getProducts, endConnection } from 'react-native-iap'

import { subscription_carousel } from '../../../constants/subscription'
import {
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

export const Subscription: React.FC<SubscriptionModalProps> = ({
  isSubscriptionVisible,
  close,
}) => {
  const [selectedCarousel] = useState<number>(0)
  const [selected, setSelected] = useState<number>(0)
  const [rniapInitialized] = useState<boolean>(false)
  // TODO: Here i have initialized hard coded data due to api has empty data. Once api will populate data, initial data  should be empty array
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

  console.log('packages ', packages)

  // TODO: cleanup once subscription feature completed
  // useEffect(() => {
  //   try {
  //     connectAsync().then(  response => {
  //       console.log('init res ', response)
  //        const items = Platform.select({
  //         ios: ['Premium1'],
  //         android: packages?.map(item => item.product_id)
  //       });
  //       console.log('items ', items, packages)
  //       getProductsAsync(['Premium3']).then( products => {
  //         console.log('ppppp ', products)
  //       }).catch(error =>{
  //         console.log('error in fetch product details ', error)
  //       })
  //     })

  //   } catch (error) {
  //     console.log('Error in in app purchase initializing error', error)
  //   }

  //   return () => {
  //     // disconnectAsync()
  //   }
  // }, [])

  const __init__ = async () => {
    initConnection()
      .then(async (response) => {
        console.log('response ', response)
        try {
          const products = await getProducts(
            Platform.select({
              ios: ['com.bauhauslabs.koin.Premium1'],
            }) as string[]
          )
          console.log('products ', products)
        } catch (error) {
          console.warn('Error in procuts fetch ', error)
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

  let i = 0
  return (
    <Modal
      style={styles.model}
      onBackdropPress={close}
      isVisible={isSubscriptionVisible}
      animationIn={'slideInUp'}
      animationOut={'slideOutDown'}>
      <View style={styles.modalContainer}>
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
              width={SCREEN_WIDTH}
              height={SCREEN_HEIGHT * 0.22}
              data={subscription_carousel}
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
                {`By tapping the Continue, your payment will be charged to your Google Play account, and your subscription will automatically renew for the same package length at the same price until you cancel in settings in the Google play store. By tapping continue, you agree to our`}
                <TermsText style={{ textDecorationLine: 'underline' }}>
                  {' '}
                  Terms.
                </TermsText>
              </TermsText>
            </PressableText>
          </TermsGroup>
          <PressableContinue
          // onPress={openPaymentSheet}
          >
            <Text color="white" font="nats" weight="600" size={22}>
              Continue
            </Text>
          </PressableContinue>
        </PackagesContainer>
      </View>
    </Modal>
  )
}
