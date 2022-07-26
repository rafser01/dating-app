import React, { useEffect, createRef } from 'react'
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder'
import { LinearGradient } from 'expo-linear-gradient'
import { Animated, View, StyleSheet } from 'react-native'
import { scale } from '../../utils/media'
const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient)

export const MessageListShimmer = () => {
  // Handle animation
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const avatarRef = createRef<any>()
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const firstLineRef = createRef<any>()
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const secondLineRef = createRef<any>()

  useEffect(() => {
    const shimmerAnimated = Animated.stagger(400, [
      avatarRef.current.getAnimated(),
      Animated.parallel([
        firstLineRef.current.getAnimated(),
        secondLineRef.current.getAnimated(),
      ]),
    ])
    Animated.loop(shimmerAnimated).start()
  }, [])

  return (
    <>
      {[1, 2, 3, 4, 5, 6, 7].map((item, index) => {
        return (
          <View key={item + index} style={styles.row}>
            <ShimmerPlaceholder
              ref={avatarRef}
              width={scale(60)}
              height={scale(60)}
              style={{ margin: scale(15) }}
              shimmerStyle={{ borderRadius: scale(30) }}
            />
            <View style={styles.center}>
              <ShimmerPlaceholder
                ref={firstLineRef}
                style={{ marginBottom: scale(15) }}
                width={scale(280)}
              />
              <ShimmerPlaceholder ref={secondLineRef} width={scale(280)} />
            </View>
          </View>
        )
      })}
    </>
  )
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row' },
  center: { justifyContent: 'center' },
})
