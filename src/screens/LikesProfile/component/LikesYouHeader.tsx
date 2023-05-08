import React, { forwardRef, useEffect, useImperativeHandle } from 'react'
import { IconButton } from 'react-native-paper'
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import {
  DURATION_B,
  DURATION_C,
  Z_INDEX_HEADER,
} from '../../../constants/animation'
import { StyleSheet, NativeModules, Platform, SafeAreaView } from 'react-native'
import { palette } from '../../../theme'

export const LikesYouHeader = forwardRef(
  ({ navigation, setHeaderComponentHeight, scrolled }, ref) => {
    useImperativeHandle(ref, () => ({
      onOpen() {
        opacity.value = withTiming(0, { duration: DURATION_C })
      },
      onClose() {
        opacity.value = withTiming(1, { duration: DURATION_C })
      },
    }))
    const opacity = useSharedValue(1)
    const zIndex = useSharedValue(0)
    const container = useAnimatedStyle(() => ({
      opacity: opacity.value,
      zIndex: interpolate(zIndex.value, [0, 1], [0, Z_INDEX_HEADER]),
    }))
    useEffect(() => {
      if (scrolled) {
        zIndex.value = withTiming(1, { duration: DURATION_B })
        opacity.value = withTiming(1, { duration: DURATION_C })
      } else {
        zIndex.value = withTiming(0, { duration: DURATION_B })
        opacity.value = withTiming(0, { duration: DURATION_C })
      }
    }, [scrolled])
    return (
      <SafeAreaView style={styles.safeArea}>
        <Animated.View
          style={[styles.container, container]}
          onLayout={(event) => {
            setHeaderComponentHeight &&
              setHeaderComponentHeight(event?.nativeEvent?.layout?.height)
          }}>
          <IconButton
            icon="chevron-left"
            size={28}
            onPress={() => scrolled && navigation.goBack()}
            style={styles.backIcon}
          />
        </Animated.View>
      </SafeAreaView>
    )
  }
)

const styles = StyleSheet.create({
  container: {
    width: '100%',
    position: 'absolute',
    backgroundColor: palette.white,
    marginTop:
      Platform.OS == 'ios'
        ? NativeModules?.StatusBarManager?.HEIGHT - 10
        : NativeModules?.StatusBarManager?.HEIGHT,
  },
  backIcon: { width: 60 },
  safeArea: { flex: 1 },
})
