import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react'

import Animated, {
  interpolate,
  interpolateColor,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'

import { palette } from '../../theme'
import HeartIcon from '../../assets/icons/like_heart_2.png'
import SkipIcon from '../../assets/icons/dislike_2.png'
import MatchIcon from '../../assets/icons/match_icon.png'
import { SCREEN_HEIGHT } from '../../constants'

type TYPE_OF_ANIMATION = 'match' | 'like' | 'dislike'
type Props = {
  source?: 'DISCOVER' | 'LIKE'
  rootOpacityChange: (v: number, d: number) => void
  nextRecommendation: () => void
  animateNextProfile: (v: number, d: number) => void
}
type AnimateAction = {
  rootOpacityChange: (v: number, d: number) => void
  nextRecommendation: () => void
  animateNextProfile: (v: number, d: number) => void
  type: TYPE_OF_ANIMATION
}
export const LikeSkipMatchAnimation: React.FC<Props> = forwardRef(
  ({ rootOpacityChange, nextRecommendation, animateNextProfile }, ref) => {
    const type = useRef()
    const lastTime = useRef() // useEffect ->  type.current  was not listening on each time update. So made a backup listener
    const inputs = [0, 0.5, 0.6, 1]
    const isAnimating = useSharedValue(0)
    const viewGroupStyle = useAnimatedStyle(() => ({
      position: 'absolute',
      backgroundColor: interpolateColor(
        isAnimating.value,
        [0, 0.01, 0.99, 1],
        [palette.transparent, palette.white, palette.white, palette.transparent]
      ),
      left: 0,
      right: 0,
      bottom: 0,
      top: 0,
      opacity: interpolate(isAnimating.value, [0, 0.5, 0.8, 1], [0, 1, 1, 0]),
      zIndex: interpolate(
        isAnimating.value,
        [0, 0.01, 0.6, 1],
        [0, 1000, 1000, 0]
      ),
    }))
    const likeMatchImageStyle = useAnimatedStyle(() => ({
      height: 50,
      width: 50,
      marginTop: -(SCREEN_HEIGHT * 0.2),
      transform: [
        {
          scale: interpolate(
            isAnimating.value,
            [0, 0.2, 0.4, 0.6, 1],
            [1, 1.2, 1.6, 2, 0]
          ),
        },
        {
          translateY: interpolate(isAnimating.value, inputs, [0, -30, -30, 0]),
        },
      ],
      opacity: interpolate(
        isAnimating.value,
        [0, 0.2, 0.4, 0.6, 1],
        [0, 0.8, 1, 1, 0]
      ),
      flex: 1,
      alignSelf: 'center',
    }))
    const skipImageStyle = useAnimatedStyle(() => ({
      height: 50,
      width: 50,
      transform: [
        {
          scale: interpolate(
            isAnimating.value,
            [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 1],
            [1.2, 1.3, 1.4, 1.5, 1.6, 1.75, 2, 1.8, 1.4, 0]
          ),
        },
        {
          translateY: interpolate(isAnimating.value, inputs, [0, -30, -30, 0]),
        },
      ],
      opacity: interpolate(
        isAnimating.value,
        [0, 0.2, 0.4, 0.6, 1],
        [0, 0.8, 1, 1, 0]
      ),
      flex: 1,
      alignSelf: 'center',
      marginBottom: '30%',
    }))

    useImperativeHandle(ref, () => ({
      onLikeAction: (action: AnimateAction) => {
        type.current = action.type
        lastTime.current = new Date().getTime()
        if (type.current == 'match') {
          rootOpacityChange(0, 500)
        }
      },

      onSkipAction: (action: AnimateAction) => {
        type.current = action.type
        lastTime.current = new Date().getTime()
        rootOpacityChange(0, 1000)
        animateNextProfile(1, 1000)
      },
    }))

    useEffect(() => {
      if (type.current) {
        if (type.current == 'like') {
          rootOpacityChange(0, 1)
          nextRecommendation()
          animateNextProfile(1, 1)
        } else if (type.current == 'match') {
          nextRecommendation()
          animateNextProfile(1, 1)
        } else {
          nextRecommendation()
        }

        const animateRootElement = () => {
          rootOpacityChange(1, 50)
          animateNextProfile(0, 1000)
        }
        const resetType = () => {
          type.current = undefined
          lastTime.current = new Date().getTime()
        }
        isAnimating.value = withTiming(1, { duration: 1500 }, () => {
          isAnimating.value = 0
          runOnJS(animateRootElement)()
          runOnJS(resetType)()
        })
      }
    }, [type.current, lastTime.current])

    if (type.current == 'dislike') {
      return (
        <Animated.View style={viewGroupStyle}>
          <Animated.Image
            style={skipImageStyle}
            source={SkipIcon}
            resizeMode="contain"
          />
        </Animated.View>
      )
    }
    return (
      <Animated.View style={viewGroupStyle}>
        <Animated.Image
          style={likeMatchImageStyle}
          source={type.current == 'like' ? HeartIcon : MatchIcon}
          resizeMode="contain"
        />
      </Animated.View>
    )
  }
)
