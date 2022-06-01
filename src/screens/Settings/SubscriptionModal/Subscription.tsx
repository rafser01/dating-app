import React, { useState } from 'react'
import Modal from 'react-native-modal'
import { IconButton } from 'react-native-paper'
import { View } from 'react-native'

import { subscription_carousel } from '../../../constants/subscription'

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
  Pointer,
  PointerContainer,
  styles,
} from './Subscription.styled'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants/layout'

import { scale } from '../../../utils/media'
export const Subscription: React.FC<SubscriptionModalProps> = ({
  isSubscriptionVisible,
  close,
}) => {
  const [selectedCarousel, setSelectedCarousel] = useState<number>(0)
  return (
    <Modal
      style={{ marginHorizontal: 0, marginBottom: 0 }}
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
              height={SCREEN_HEIGHT * 0.25}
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
        <View style={{ backgroundColor: '#F7F7F7', height: 100 }}>
          <PointerContainer
            >
            {[0, 1, 2].map((item, index) => {
              return (
                <Pointer
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 7,
                    backgroundColor:
                      selectedCarousel == index ? '#842BD7' : '#DADADA',
                    alignSelf: 'center',
                  }}
                  key={index}></Pointer>
              )
            })}
          </PointerContainer>
        </View>
        {/** packages */}

        {/** Terms */}
      </View>
    </Modal>
  )
}
