import React, { useState } from 'react'
import Modal from 'react-native-modal'
import { IconButton } from 'react-native-paper'
import { Image, Platform, View } from 'react-native'

import { subscription_carousel } from '../../../constants/subscription'

import { SubscriptionModalProps, SubscriptionProduct } from './Subscription.props'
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
  PackagesContainer,
  Pointer,
  PointerContainer,
  styles,
} from './Subscription.styled'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants/layout'

import { scale } from '../../../utils/media'
import { useQuery } from 'react-query'
import { getSubscriptionPackages } from './Subscription.api'
import _ from 'lodash'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { Text } from '../../../components'
export const Subscription: React.FC<SubscriptionModalProps> = ({
  isSubscriptionVisible,
  close,
}) => {
  const [selectedCarousel, setSelectedCarousel] = useState<number>(0);
  const [selected, setSelected] = useState<number>(0);

  // TODO: Here i have initialized hard coded data due to api has empty data. Once api will populate data, initial data  should be empty array
  const {data: packages} = useQuery<SubscriptionProduct[], Error>(['SubscriptionPackages'], ()=> getSubscriptionPackages(Platform.OS as 'ios' | 'android'), {initialData: [{
    id: "1", months: 1, price: 29.99
  }, {
    id: "2", months: 3, price: 59.99
  }, {
    id: "3", months: 6, price: 89.99
  }, {
    id: "4", months: 9999, price: 229.99
  }]})
  console.log('packages ', packages)

  function renderPackage(item: SubscriptionProduct, index: number) {
    const monthText = item.months > 6 ? 'Lifetime' : item.months > 1 ? item.months+' months' : '1 month';
    const price = item.months > 6 ? `$${item.price}` : item.months > 1 ? `$${item.price}/ months` : `$${item.price}/ month`;
    let imageSource;
    switch(index){
      case 3:
        imageSource = require('../../../assets/icons/package4.png');
        break;
      case 2: 
        imageSource = require('../../../assets/icons/package3.png');
        break;
      case 1: 
        imageSource = require('../../../assets/icons/package2.png');
        break;
      default:
        imageSource = require('../../../assets/icons/package1.png');
    }
    return (
      <TouchableOpacity
          key={index}
          onPress={() => {setSelected(index)}}
          style={{
            width: SCREEN_WIDTH * 0.42,
            margin: 10,
            height: SCREEN_WIDTH * 0.38,
            borderRadius: 10,
            backgroundColor: 'white',
            justifyContent: 'center',
            alignItems: 'center',
            borderColor: selected === index ? '#842BD7' : 'white',
            borderWidth: 2,
          }}>
          <View style={{ alignSelf: 'center', padding: 10 }}>
            <Image
              source={imageSource}
              style={{ width: 40, height: 40 }}
              resizeMode="contain"
            />
          </View>
          <Text color="gray" weight="600" size={14} align="center">
            {`${monthText}`}
          </Text>
          <Text  style={{paddingBottom: 20}} color="gray" weight="600" size={14} align="center">
            {price}
          </Text>
          {
            index == 0 ? <View
            style={{
              backgroundColor: '#4A95F2',
              top: -(SCREEN_WIDTH * 0.050),
              paddingHorizontal: 10,
              paddingVertical: 2,
              borderRadius: 10,
              marginTop: 10,
              position: 'absolute',
            }}>
            <Text color="white" weight="600" size={12} align="center">
              {`MOST POPULAR`}
            </Text>
          </View> : null
          }
          
        </TouchableOpacity>
    )
  }
  let i=0;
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
        {/** packages */}
        <PackagesContainer>
          <PointerContainer
            >
            {[0, 1, 2].map((item, index) => {
              return (
                <Pointer
                  selectedCarousel={selectedCarousel}
                  index={index}
                  key={index}></Pointer>
              )
            })}
          </PointerContainer>
          <View style={{justifyContent:'center', alignItems:'center'}}>
            {
              _.chunk(packages, 2).map((rowArray, index)=> {
                {/** package row */}
                return (
                  <View key={index} style={{flexDirection: 'row'}}>
                    {
                      rowArray.map((item) => {
                        i++;
                        return renderPackage(item, (i-1))
                      })
                    }
                  </View>
                )
              })
            }
          </View>
        </PackagesContainer>
        {/** Terms */}
      </View>
    </Modal>
  )
}
