import React, { useState } from 'react'
import Modal from 'react-native-modal'
import { IconButton } from 'react-native-paper'
import { Platform, View } from 'react-native'
import _ from 'lodash'
import { useQuery } from 'react-query'

import {
  PACKAGE_INITIAL_DATA,
  subscription_carousel,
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
  MostPopularView,
  PackageIcon,
  PackageIconContainer,
  PackageItemContainer,
  PackagePressable,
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

  function renderPackage(item: SubscriptionProduct, index: number) {
    const monthText =
      item.months > 6
        ? 'Lifetime'
        : item.months > 1
        ? item.months + ' months'
        : '1 month'
    const price =
      item.months > 6
        ? `$${item.price}`
        : item.months > 1
        ? `$${item.price}/ months`
        : `$${item.price}/ month`
    let imageSource
    switch (index) {
      case 3:
        imageSource = require('../../../assets/icons/package4.png')
        break
      case 2:
        imageSource = require('../../../assets/icons/package3.png')
        break
      case 1:
        imageSource = require('../../../assets/icons/package2.png')
        break
      default:
        imageSource = require('../../../assets/icons/package1.png')
    }
    return (
      <PackagePressable
        key={index}
        selected={selected}
        index={index}
        onPress={() => {
          setSelected(index)
        }}>
        <PackageIconContainer>
          <PackageIcon source={imageSource} resizeMode="contain" />
        </PackageIconContainer>
        <Text color="gray" weight="600" size={14} align="center">
          {`${monthText}`}
        </Text>
        <Text
          style={{ paddingBottom: 20 }}
          color="gray"
          weight="600"
          size={14}
          align="center">
          {price}
        </Text>
        {index == 0 ? (
          <MostPopularView>
            <Text color="white" weight="600" size={12} align="center">
              {`MOST POPULAR`}
            </Text>
          </MostPopularView>
        ) : null}
      </PackagePressable>
    )
  }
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
        <PackagesContainer style={{ paddingHorizontal: 20 }}>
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
                    return renderPackage(item, i - 1)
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
