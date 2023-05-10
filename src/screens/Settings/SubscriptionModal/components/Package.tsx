import React from 'react'
import { Text } from '../../../../components'
import { translate } from '../../../../i18n'
import { PackageProps } from '../Subscription.props'
import {
  MostPopularView,
  PackagePressable,
  styles,
} from '../Subscription.styled'
import { View } from 'react-native'

const PROMOTIONAL_TEXT = ['', ' SAVE -33%', ' SAVE -50%', 'NO SUBSCRIPTION']
export const Package: React.FC<PackageProps> = ({
  item,
  index,
  selected,
  setSelected,
}) => {
  const monthText =
    item.duration == -1
      ? 'Lifetime'
      : item.duration > 1
      ? item.duration + ' months'
      : '1 Month'
  const price =
    item.duration == -1
      ? `$${item.price}`
      : item.duration > 1
      ? `$${item.price}/ ${item.duration} months`
      : `$${item.price}/ month`
  // let imageSource
  // switch (index) {
  //   case 3:
  //     imageSource = require('../../../../assets/icons/package4.png')
  //     break
  //   case 2:
  //     imageSource = require('../../../../assets/icons/package3.png')
  //     break
  //   case 1:
  //     imageSource = require('../../../../assets/icons/package2.png')
  //     break
  //   default:
  //     imageSource = require('../../../../assets/icons/package1.png')
  // }
  return (
    <PackagePressable
      style={styles.pressAbleContainer}
      key={index}
      selected={selected}
      index={index}
      onPress={() => {
        setSelected(index)
      }}>
      {/* <PackageIconContainer>
        <PackageIcon source={imageSource} resizeMode="contain" />
      </PackageIconContainer> */}
      <Text color="gray" weight="600" size={14} align="center">
        {`${monthText}`}
      </Text>
      <Text
        style={styles.priceText}
        color="gray"
        weight="600"
        size={14}
        align="center">
        {price}
      </Text>
      {PROMOTIONAL_TEXT[index] ? (
        <View style={styles.discountContainer}>
          <Text style={styles.discountText}>{PROMOTIONAL_TEXT[index]} </Text>
        </View>
      ) : null}

      {index == 0 ? (
        <MostPopularView>
          <Text color="black" weight="600" size={12} align="center">
            {translate('settings.mostPopular')}
          </Text>
        </MostPopularView>
      ) : null}
    </PackagePressable>
  )
}
