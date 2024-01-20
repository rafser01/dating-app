import React, { forwardRef, memo, useImperativeHandle } from 'react'

import Animated, {
  interpolate,
  interpolateColor,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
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
  // rootOpacityChange: (v: number, d: number) => void
  nextRecommendation: () => void
  animateNextProfile: (v: number, d: number) => void
}
type AnimateAction = {
  // rootOpacityChange: (v: number, d: number) => void
  nextRecommendation: () => void
  animateNextProfile: (v: number, d: number) => void
  type: TYPE_OF_ANIMATION
  callBack: () => void
}
 const Animation: React.FC<Props> = forwardRef(
  ({   nextRecommendation, animateNextProfile }, ref) => {
    const inputs = [0, 0.5, 0.6, 1]
    const isAnimatingDislike = useSharedValue(0)
    const isAnimatingLike = useSharedValue(0)
    const isAnimatingMatch = useSharedValue(0)
    const isAnimating = useSharedValue(0)
    const isAnimatingGB = useSharedValue(0)
    const viewGroupStyle = useAnimatedStyle(() => ({
      position: 'absolute',
      backgroundColor: interpolateColor(
        isAnimatingGB.value,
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
        [-200, 1000, 1000, 0]
      ),
    }))
    // const likeImageStyle = useAnimatedStyle(() => ({
    //   height: 50,
    //   width: 50,
    //   marginTop: SCREEN_HEIGHT * 0.4,
    //   transform: [
    //     {
    //       scale: interpolate(
    //         isAnimatingLike.value,
    //         [0, 0.2, 0.4, 0.6, 1],
    //         [1, 1.2, 1.6, 2, 0]
    //       ),
    //     },
    //     {
    //       translateY: interpolate(
    //         isAnimatingLike.value,
    //         inputs,
    //         [0, -30, -30, 0]
    //       ),
    //     },
    //   ],
    //   opacity: interpolate(
    //     isAnimatingLike.value,
    //     [0, 0.2, 0.4, 0.6, 1],
    //     [0, 0.8, 1, 1, 0]
    //   ),
    //   flex: 1,
    //   alignSelf: 'center',
    //   position: 'absolute',
    // }))
   
    const likeImageStyle = useAnimatedStyle(() => ({
      height: 30,
      width: 30,
      marginTop: -250,
      transform: [
        {
          scale: interpolate(
            isAnimatingLike.value,
            [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 1],
            [1.2, 1.3, 1.4, 1.5, 1.6, 1.75, 2.5, 1.8, 1.4, 0]
          ),
        },
        // {
        //   translateY: interpolate(
        //     isAnimatingLike.value,
        //     inputs,
        //     [0, -50, -60, -60]
        //   ),
        // },
      ],
      opacity: interpolate(
        isAnimatingLike.value,
        [0, 0.2, 0.4, 0.6, 1],
        [0, 0.5, .5, .5, .2]
      ),
      flex: 1,
      alignSelf: 'center',
      // marginTop: -(SCREEN_HEIGHT * 0.1),
      zIndex: interpolate(
        isAnimatingLike.value,
        [0, .6,  1],
        [0, 10000, 10000]
      )
    }),[isAnimatingLike.value])
    const animateRootElement = () => {
      // rootOpacityChange(1, 50)
      animateNextProfile(0, 1000)
      // resetValues()
    }
     
    useImperativeHandle(ref, () => ({
      onLikeAction: (action: AnimateAction) => {
        // rootOpacityChange(0, 1)
        const runNextProfile = () => {
            nextRecommendation()
            action?.callBack()

            // setTimeout(() => {
            //   resetValues()
            // }, 1000);
            setTimeout(() => {
              isAnimating.value = withTiming(1, { duration: 300 }, () => {
                // isAnimating.value = 0
                // runOnJS(animateNextProfile)(0,400)
              })
              isAnimatingLike.value =  withTiming(1, { duration: 300 }, () => {
                // isAnimatingDislike.value = 0
                runOnJS(resetValues)()
              })
            }, 200);
          }
        
        isAnimating.value = withDelay(200,withTiming(.6, { duration: 1 }))
        isAnimatingLike.value = withDelay(200, withTiming(.6, {duration: 400}, () => {
            isAnimatingGB.value = withTiming(.6, {duration: 1})
            
            // runOnJS(animateNextProfile)(1,1)
            runOnJS(runNextProfile)()
        }))
        // if (action.type == 'like') {
        //   isAnimatingLike.value = withTiming(1, { duration: 1000 }, () => {
        //     isAnimatingLike.value = 0
        //     isAnimating.value = withTiming(0, { duration: 500 })
        //     runOnJS(animateRootElement)()
        //   })
        // } else {
        //   isAnimatingMatch.value = withTiming(1, { duration: 1000 }, () => {
        //     isAnimatingMatch.value = 0
        //     isAnimating.value = withTiming(0, { duration: 500 })
        //     runOnJS(animateRootElement)()
        //   })
        // }
      },
    
      onSkipAction: () => {
        const runNextProfile = () => {
          nextRecommendation()
          setTimeout(() => {
            isAnimating.value = withTiming(1, { duration: 300 }, () => {
              // isAnimating.value = 0
              // runOnJS(animateNextProfile)(0,400)
            })
            isAnimatingDislike.value =  withTiming(1, { duration: 300 }, () => {
              // isAnimatingDislike.value = 0
              runOnJS(resetValues)()
            })
          }, 200);
        }
       
        isAnimating.value = withTiming(.6, { duration: 1 })

        isAnimatingDislike.value = withTiming(.6, { duration: 400 }, () => {
          
          runOnJS(animateNextProfile)(1,1)
          runOnJS(runNextProfile)()
          
        })
 
      },
    }))

    const resetValues = () => {
      isAnimatingLike.value = 0
      isAnimating.value = 0
      isAnimatingGB.value = 0
    }
    return (
      <Animated.View style={viewGroupStyle}>
      
        <Animated.Image
          style={likeImageStyle}
          source={HeartIcon}
          resizeMode="contain"
        />
       
      </Animated.View>
    )
  }
)
export const LikeAnimation = memo(Animation, () => true)