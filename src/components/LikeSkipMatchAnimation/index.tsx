import React, { forwardRef, useImperativeHandle, useRef } from 'react'
import { Box } from '../Box'
import Animated, { interpolate, interpolateColor, runOnJS, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants'
import { palette } from '../../theme'
import HeartIcon from '../../assets/icons/like_heart_2.png'
import SkipIcon from '../../assets/icons/dislike_2.png'
import MatchIcon from '../../assets/icons/match_icon.png'
import { DURATION_C, DURATION_D } from '../../constants/animation'
type TYPE_OF_ANIMATION = 'match' | 'like' | 'dislike'
type Props = {
    source: 'DISCOVER' | 'LIKE'

}
type AnimateAction = {
    rootOpacityChange:(v: number, d: number) => void , nextRecommendation: () => void, animateNextProfile: (v: number, d: number) => void , type: TYPE_OF_ANIMATION 
}
export const LikeSkipMatchAnimation: React.FC<Props> = forwardRef(({source}, ref) => {
    const type = useRef()
    useImperativeHandle(ref, () => ({
        onLikeAction: (action: AnimateAction ) => {
            type.current = action.type
            setTimeout(() => {
                action.rootOpacityChange(0, 1)
                action.nextRecommendation()
                action.animateNextProfile(1, 1)
            }, 700);
            const animateRootElement = () => {
                action.rootOpacityChange(1, 50)
                action.animateNextProfile(0, 1000)
            }
            isAnimating.value =  withTiming(1, {duration: 1500}, () => {
                isAnimating.value = 0
                runOnJS(animateRootElement)()
            })
         
        },
        onMatchAction: () => {
 
        },
        onSkipAction: () => {
      
        }
    }))

    const close = () => {
        setTimeout(() => {
            isAnimating.value = withTiming(0, {duration: 1000})
        }, 4000);
    }
    const inputs= [0, .5, .6, 1]
    const isAnimating = useSharedValue(0)
    const likeMatchStyle = useAnimatedStyle(() => ({
        // width: SCREEN_WIDTH,
        // height: SCREEN_HEIGHT,
        position: 'absolute',
        backgroundColor: interpolateColor(isAnimating.value, [0, .01,.99,  1], [palette.transparent, palette.white, palette.white, palette.transparent]),
        left: 0, right: 0, bottom: 0, top: 0,
        opacity: interpolate(isAnimating.value, [0, .5, .8, 1], [0,1, 1, 0]),
        zIndex: interpolate(isAnimating.value, [0, .01, .6, 1], [0,1000, 1000, 0]),
    }))
        const likeMatchImageStyle = useAnimatedStyle(() => ({
            height: 50, width: 50,
            transform: [{
                scale: interpolate(isAnimating.value, [0, .2, .4, .6, 1], [1, 1.2, 1.6, 2, 0])
            }, {
                translateY: interpolate(isAnimating.value, inputs, [0, -30, -30, 0])
            }],
            opacity: interpolate(isAnimating.value, [0, .2, .4, .6, 1], [0, .8, 1, 1, 0]),
            flex: 1, alignSelf: 'center',
        }))
        if(type.current == 'dislike'){
            return null
        }
        return (
            <Animated.View style={likeMatchStyle}>
                 <Animated.Image
                    style={likeMatchImageStyle}
                    source={type.current == 'like' ? HeartIcon : MatchIcon}
                    resizeMode="contain"
                />
            </Animated.View>
        )
    
})

// const styles = StyleSheet.create({
//     container: { position: 'absolute', left: 0, right: 0, bottom: 0, top: 0 },
//     image: { flex: 1, alignSelf: 'center', height: 10, width: 10 },
//   })