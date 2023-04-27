import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useReducer,
  useState,
} from 'react'
import { Text, StyleSheet } from 'react-native'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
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
      // scrolled,
      setHeaderComponentHeight,
    }: DiscoverHeaderProps,
    ref
  ) => {
    const { top } = useSafeAreaInsets()
    const [scrolled, setScrolled] = useState<boolean>(false)
    const shouldRenderIcon = useMemo(
      () => !!iconProps || !!renderIcon,
      [iconProps, renderIcon]
    )
    const [, forceUpdate] = useReducer(x => x+1, 0)
    const rootBlurViewOpacity = useSharedValue(0)
    const containerAnimation = useAnimatedStyle(() => {
      return {
        opacity: rootBlurViewOpacity.value,
      }
    })

    useEffect(() => {
      if (scrolled) {
        rootBlurViewOpacity.value = withTiming(1, { duration: 100 })
      }
    }, [scrolled])

    useImperativeHandle(ref, () => ({
      onOpen() {
        rootBlurViewOpacity.value = withTiming(0, { duration: 100 })
      },
      onClose() {
        rootBlurViewOpacity.value = withTiming(1, { duration: 100 })
      },
      forceUpdate(scrolled) {
        // console.log('force update, ', scrolled)
        // forceUpdate()
        // setScrolled(scrolled)
      }
    }))
    return (
      <>
        {/* <AnimatedBlurView blurAmount={20} reducedTransparencyFallbackColor={'white'} blurType='material' style={[StyleSheet.absoluteFill,  rootBlurViewStyle, {position: 'absolute',height: headerComponentHeight}, { marginLeft: -20, marginRight: -20 }]} /> */}
        <Animated.View
          style={[
            style.container,
            scrolled ? style.scrolledDesign : {},
            containerAnimation,
          ]}
          onLayout={(event) => {
            setHeaderComponentHeight &&
              event?.nativeEvent?.layout &&
              setHeaderComponentHeight(event?.nativeEvent?.layout?.height)
          }}
          scrolled={scrolled}>
          {scrolled && (
            <DiscoverHeaderTitleContainer>
              <Text style={styles.titleScrolled}>{name}</Text>
            </DiscoverHeaderTitleContainer>
          )}
          {shouldRenderIcon && (
            <DiscoverHeaderIconContainer top={top}>
              {iconProps && <IconButton {...iconProps} />}
              {renderIcon && remove ? renderIcon : null}
            </DiscoverHeaderIconContainer>
          )}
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
