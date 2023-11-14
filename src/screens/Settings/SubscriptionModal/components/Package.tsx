import React from 'react'
import { PackageProps } from '../Subscription.props'
import { PackagePressable, styles } from '../Subscription.styled'
import { Box } from '../../../../components/Box'
import { RestyleText } from '../../../../components/ReStyleText'

import { SCREEN_HEIGHT } from '../../../../constants'
import { IS_BIG_SCREEN, IS_IOS } from '../../../../constants/breakpoint'
import { dynamicCSS } from '../../../../utils/styleUtils'

const PROMOTIONAL_TEXT = [' ', 'Save 50%', 'Save 67%', ' Save 75%']
const MONTH_TEXT = ['1 week', '1 month', '3 months', '6 months']
export const Package: React.FC<PackageProps> = ({
  item,
  index,
  selected,
  setSelected,
}) => {
  // eslint-disable-next-line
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
      ? `$${item.price}/wk`
      : `$${item.price}/wk`
  /*
   * fix: upgrade screen package title and other text style
   */
  return (
    <PackagePressable
      style={styles.pressAbleContainer}
      key={index}
      selected={selected}
      index={index}
      onPress={() => {
        setSelected(index)
      }}>
      {PROMOTIONAL_TEXT[index] ? (
        <Box
          position="absolute"
          top={0}
          borderTopLeftRadius={5}
          borderTopRightRadius={5}
          backgroundColor={selected == index ? 'primary' : 'white3'}
          paddingHorizontal={'ten'}
          height={SCREEN_HEIGHT * 0.035}
          alignItems="center"
          justifyContent="center"
          style={dynamicCSS('width', '100%')}>
          <RestyleText
            fontFamily="poppins-semibold"
            textAlign="center"
            color={selected == index ? 'white' : 'black'}
            fontSize={IS_BIG_SCREEN ? 12 : 11}
            fontWeight={ IS_IOS ? 'normal':'700'} 
            >
            {' '}
            {PROMOTIONAL_TEXT[index]}
          </RestyleText>
        </Box>
      ) : null}
      {MONTH_TEXT[index] ? (
        <Box style={dynamicCSS('marginTop', 10)}>
          <RestyleText
            fontFamily="poppins-medium"
            fontWeight="400"
            fontSize={IS_BIG_SCREEN ? 15 : 12}
            textAlign="center"
            color="black3"
            style={dynamicCSS('marginTop', 5)}>
            {MONTH_TEXT[index]}
          </RestyleText>
        </Box>
      ) : null}
      <Box style={dynamicCSS('marginTop', 8)}>
        <RestyleText
          fontFamily="poppins-semibold"
          color="dark"
          style={[styles.priceText, styles.fontWeightForAndroid]}
          fontSize={IS_BIG_SCREEN ? 15 : 13}
          textAlign="center">
          {price}
        </RestyleText>
      </Box>

      <Box style={dynamicCSS('marginTop', 10)}>
        <RestyleText
          style={styles.priceText}
          fontFamily="poppins"
          color="black3"
          fontSize={IS_BIG_SCREEN ? 13 : 12}
          textAlign="center">
          {`${item.price} total`}
        </RestyleText>
      </Box>
    </PackagePressable>
  )
}
