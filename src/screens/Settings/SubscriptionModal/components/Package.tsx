import React from 'react'
import { PackageProps } from '../Subscription.props'
import {
  PackagePressable,
  styles,
} from '../Subscription.styled'
import { Box } from '../../../../components/Box'
import { RestyleText } from '../../../../components/ReStyleText'
import { dynamicCSS } from '../../../../utils/styleUtils'
import { SCREEN_HEIGHT } from '../../../../constants'
import { IS_BIG_SCREEN } from '../../../../constants/breakpoint'

const PROMOTIONAL_TEXT = [' ', 'Save 50%', 'Save 67%', ' Save 75%']
const MONTH_TEXT = ['1 week', '1 month', '3 months', '6 months']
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
      ? `$${item.price}/wk`
      : `$${item.price}/wk`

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
        style={dynamicCSS('width',"100%")}
        >
        <RestyleText
          fontFamily="poppins-semibold"
          textAlign="center"
          color={selected == index ? 'white3' : 'black3'}
          fontSize={IS_BIG_SCREEN ? 12 : 11}
          
          >
          {' '}
          {PROMOTIONAL_TEXT[index]}
        </RestyleText>
      </Box>)
      : null}
      {MONTH_TEXT[index] ? (
      <RestyleText
        fontFamily="poppins-medium"
        fontSize={IS_BIG_SCREEN ? 13 : 12}
        textAlign="center"
        color="black3"
        marginTop={'large'}
        >
        {MONTH_TEXT[index]}
      </RestyleText>
      ):  null}
      <RestyleText
        fontFamily="poppins-semibold"
        color="dark"
        style={styles.priceText}
        fontSize={IS_BIG_SCREEN ? 14 : 13}
        textAlign="center"
        paddingVertical={'five'}
        >
        {price} 
      </RestyleText>

      <RestyleText
        style={styles.priceText}
        fontFamily='poppins'
        color="black3"
        fontSize={IS_BIG_SCREEN ? 13 : 12}
        textAlign="center">
        {`${item.price} total`}
      </RestyleText>
    </PackagePressable>
  )
}
