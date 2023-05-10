import React, { useEffect } from 'react'
import Animated, {
  interpolate,
  interpolateColor,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import HeartIcon from '../../assets/icons/heart_animation_icon.png'
import { DURATION_D } from '../../constants/animation'
import { StyleSheet } from 'react-native'

type Props = {
  setHeartIconAnimation: (v: boolean) => void
  isMatch: boolean
  setItsAMatchVisibility: (v: boolean) => void
}

export const HeartIconAnimation: React.FC<Props> = ({
  setHeartIconAnimation,
  isMatch,
  setItsAMatchVisibility,
}) => {
  useEffect(() => {
    imageScale.value = withTiming(1, { duration: DURATION_D * 2.5 }, () => {
      runOnJS(callBack)()
    })
  }, [])

  const callBack = () => {
    setHeartIconAnimation && setHeartIconAnimation(false)
    if (isMatch) {
      setItsAMatchVisibility && setItsAMatchVisibility(true)
    }
  }
  const imageScale = useSharedValue(0)
  const imageAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        scale: interpolate(imageScale.value, [0, 1], [1, 15]),
      },
    ],
    opacity: interpolate(imageScale.value, [0, 1], [1, 0]),
  }))

  return (
    <Animated.View
      style={[
        styles.container,
        {
          backgroundColor: interpolateColor(
            imageScale.value,
            [0, 1],
            ['white', 'transparent']
          ),
        },
      ]}>
      <Animated.Image
        style={[styles.image, imageAnimatedStyle]}
        source={HeartIcon}
        resizeMode="contain"
      />
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  container: { position: 'absolute', left: 0, right: 0, bottom: 0, top: 0 },
  image: { flex: 1, alignSelf: 'center', height: 10, width: 10 },
})
