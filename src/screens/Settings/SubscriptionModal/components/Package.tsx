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
import { Box } from '../../../../components/Box'
import { RestyleText } from '../../../../components/ReStyleText'
import { dynamicCSS } from '../../../../utils/styleUtils'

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
      <Box
        position="absolute"
        top={0}
        borderTopLeftRadius={5}
        borderTopRightRadius={5}
        backgroundColor={selected == index ? 'primary' : 'white3'}
        paddingHorizontal={'ten'}
        height={30}
        alignItems="center"
        justifyContent="center"
        style={dynamicCSS('width',"100%")}
        >
        <RestyleText
          fontFamily="poppins-medium"
          textAlign="center"
          color={selected == index ? 'white3' : 'black3'}>
          {' '}
          Save 67 %
        </RestyleText>
      </Box>
      {/* <PackageIconContainer>
        <PackageIcon source={imageSource} resizeMode="contain" />
      </PackageIconContainer> */}
      <RestyleText
        fontFamily="poppins-medium"
        fontSize={13}
        textAlign="center"
        color="black3"
        marginTop={'large'}
        >
        {`${monthText}`}
      </RestyleText>
      <RestyleText
        fontFamily="poppins-semibold"
        color="dark"
        style={styles.priceText}
        fontSize={14}
        textAlign="center"
        paddingVertical={'five'}
        >
        {/* {price} */} $4.99/wk
      </RestyleText>

      <RestyleText
        style={styles.priceText}
        fontFamily='poppins'
        color="black3"
        fontSize={12}
        textAlign="center">
        {/* {price} */} $59.99 total
      </RestyleText>
      {/* {PROMOTIONAL_TEXT[index] ? (
        <View style={styles.discountContainer}>
          <Text style={styles.discountText}>{PROMOTIONAL_TEXT[index]} </Text>
        </View>
      ) : null} */}

      {/* {index == 0 ? (
        <MostPopularView>
          <Text color="black" weight="600" size={12} align="center">
            {translate('settings.mostPopular')}
          </Text>
        </MostPopularView>
      ) : null} */}
    </PackagePressable>
  )
}
