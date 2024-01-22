import React, { forwardRef } from 'react'
import { Text, StyleSheet } from 'react-native'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated'
import { IconButton } from 'react-native-paper'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Margin } from '../../../components'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants/layout'

import { DiscoverHeaderProps } from './DiscoverHeader.props'
import {
  DiscoverHeaderIconContainer,
  DiscoverHeaderTitleContainer,
  styles,
} from './DiscoverHeader.styled'
import { theme } from '../../../theme'

const DiscoverHeader = forwardRef(
  (
    {
      title,
      iconProps,
      renderIcon,
      remove,
      name,

      // setHeaderComponentHeight,
    }: DiscoverHeaderProps,
    // eslint-disable-next-line
    ref
  ) => {
    const { top } = useSafeAreaInsets()

    const rootBlurViewOpacity = useSharedValue(1)
    const containerAnimation = useAnimatedStyle(() => {
      return {
        opacity: rootBlurViewOpacity.value,
      }
    })

    return (
      <>
        {/* <AnimatedBlurView blurAmount={20} reducedTransparencyFallbackColor={'white'} blurType='material' style={[StyleSheet.absoluteFill,  rootBlurViewStyle, {position: 'absolute',height: headerComponentHeight}, { marginLeft: -20, marginRight: -20 }]} /> */}
        <Animated.View
          style={[style.container, style.scrolledDesign, containerAnimation]}
          // onLayout={(event) => {
          //   setHeaderComponentHeight &&
          //     event?.nativeEvent?.layout &&
          //     setHeaderComponentHeight(event?.nativeEvent?.layout?.height)
          // }}
          >
          <DiscoverHeaderTitleContainer>
            <Text style={styles.titleScrolled}>{name}</Text>
          </DiscoverHeaderTitleContainer>

          <DiscoverHeaderIconContainer top={top}>
            {iconProps && <IconButton {...iconProps} />}
            {renderIcon && remove ? renderIcon : null}
          </DiscoverHeaderIconContainer>

          <Margin mt={SCREEN_HEIGHT * 0.055} />
          {!remove && <Text style={styles.title}>{title}</Text>}
          {/*{!remove && <Divider mt={7.5} style={{ width: SCREEN_WIDTH }} />} */}
        </Animated.View>
      </>
    )
  }
)

export default DiscoverHeader

const style = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.background,
    paddingTop: '10%',
    position: 'absolute',
  },
  scrolledDesign: {
    flexDirection: 'row',
    paddingHorizontal: SCREEN_WIDTH * 0.1,
  },
  // background-color: ${({ theme }) => theme.colors.background};
  // padding-top: 11%;
  // ${({ scrolled }) =>
  //   scrolled &&
  //   `
  // flex-direction: row;
  // padding-horizontal: ${SCREEN_WIDTH * 0.035}px;
  // `}
})
