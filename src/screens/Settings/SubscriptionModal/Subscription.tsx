import React, { useEffect, useState } from 'react'
import Modal from 'react-native-modal'
import { IconButton } from 'react-native-paper'
import { Platform, View } from 'react-native'
import _ from 'lodash'
import { useQuery } from 'react-query'
import * as InAppPurchases from 'expo-in-app-purchases'

import {
  PACKAGE_INITIAL_DATA,
  SUBSCRIPTION_CAROUSEL_DATA,
} from '../../../constants/subscription'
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

export const Subscription: React.FC<SubscriptionModalProps> = ({
  isSubscriptionVisible,
  close,
}) => {
  const [selectedCarousel] = useState<number>(0)
  const [selected, setSelected] = useState<number>(0)

  // TODO: Here i have initialized hard coded data due to api has empty data. Once api will populate data, initial data  should be empty array
  const { data: packages } = useQuery<SubscriptionProduct[], Error>(
    ['SubscriptionPackages'],
    () => getSubscriptionPackages(Platform.OS as 'ios' | 'android'),
    {
      initialData: PACKAGE_INITIAL_DATA,
    }
  )

  useEffect(() => {
    InAppPurchases.connectAsync()

    return () => {
      InAppPurchases.disconnectAsync()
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
