import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react'
import Animated, {
  interpolate,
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
    const marginBottomOfContainer = useSharedValue(0)
    const containerStyle = useAnimatedStyle(() => ({
      transform: [
        {
          translateY: containerTranslateY.value,
        },
        {
          scaleY: interpolate(
            containerOpacity.value,
            [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
            [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1]
          ),
        },
      ],
      opacity: containerOpacity.value,
      zIndex: 10000,
      marginBottom: marginBottomOfContainer.value,
    }))
    useEffect(() => {
      if (type == 'image') {
        marginBottomOfContainer.value = withTiming(30, { duration: 300 })
      } else if (type == 'quote') {
        marginBottomOfContainer.value = withTiming(50, { duration: 300 })
      }
    }, [type])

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
        containerOpacity.value = withTiming(1, { duration: 500 })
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
