import React, { forwardRef, useImperativeHandle, useRef } from 'react'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { useAnimationUtilities } from '../../../../hooks/use-animation-utilities/useAnimationUtilities'
import { SelectedComponent } from '../../../../hooks/use-animation-utilities/TAnimationsUtilities'
import { RecommendedUser } from '../../../../fetchers/users.types'

type Props = {
  recommended_user: RecommendedUser
}
export const ElementWithCommentsWrapper: React.FC<Props> = forwardRef(
  ({ children, recommended_user }, ref) => {
    const viewRef = useRef()
    const type = recommended_user?.liked_image_id ? 'image' : 'quote'
    const { calculate } = useAnimationUtilities({ width: 0, height: 0 })
    const containerTranslateY = useSharedValue(0)
    const containerOpacity = useSharedValue(1)
    const containerStyle = useAnimatedStyle(() => ({
      transform: [
        {
          translateY: containerTranslateY.value,
        },
      ],
      opacity: containerOpacity.value,
      zIndex: 10000,
      marginBottom: recommended_user?.interested
        ? type == 'image'
          ? 30
          : 50
        : 0,
    }))
    useImperativeHandle(ref, () => ({
      animateToCenter: (component: SelectedComponent) => {
        const value =
          calculate({ ...component, py: 10 }).animateTo({
            ...component,
            py: 10,
          }) - 50
        containerTranslateY.value = withTiming(value, { duration: 500 })
        // containerOpacity.value =  withTiming(0, {duration: 500})
      },
      backToTop: () => {
        containerTranslateY.value = withTiming(0, { duration: 500 })
        containerOpacity.value = withTiming(1, { duration: 500 })
      },
      hide: () => {
        containerTranslateY.value = withTiming(
          -viewRef?.current?.height || 150,
          { duration: 500 }
        )
        containerOpacity.value = withTiming(0, { duration: 500 })
      },
      show: () => {
        containerTranslateY.value = withTiming(0, { duration: 500 }, () => {
          containerOpacity.value = withTiming(1, { duration: 500 })
        })
      },
      onKeyboardOpen: () => {
        containerTranslateY.value = withTiming(-100, { duration: 500 })
      },
      onKeyboardClose: () => {
        containerTranslateY.value = withTiming(100, { duration: 500 })
      },
    }))

    return (
      <Animated.View
        onLayout={(event) => {
          if (event?.nativeEvent?.layout?.height) {
            // commentMarginTopForShortView.value= event?.nativeEvent?.layout?.height
            if (event?.nativeEvent?.layout) {
              viewRef.current = event?.nativeEvent?.layout
            }
          }
        }}
        style={containerStyle}>
        {children}
      </Animated.View>
    )
  }
)
